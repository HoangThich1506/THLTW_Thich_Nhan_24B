<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\product as Product;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    // Danh sách sản phẩm
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min(100, max(1, (int) $request->query('per_page', 10)));
        $keyword = trim((string) $request->query('keyword', ''));

        $products = Product::with([
            'category',
            'brand',
            'primaryImage',
        ])
            ->active()
            ->when($keyword !== '', function ($query) use ($keyword) {
                $query->where(function ($q) use ($keyword) {
                    $q->where('product_name', 'like', "%{$keyword}%")
                        ->orWhere('sku', 'like', "%{$keyword}%");
                });
            })
            ->orderBy('product_name')
            ->paginate($perPage);

        return ProductResource::collection($products);
    }

    // Chi tiết sản phẩm
    public function show($id): ProductResource
    {
        $product = Product::with([
            'category',
            'brand',
            'primaryImage',
        ])->findOrFail($id);

        return new ProductResource($product);
    }

    // Tìm sản phẩm theo slug
    public function slug($slug): ProductResource
    {
        $product = Product::with([
            'category',
            'brand',
            'primaryImage',
        ])->where('slug', $slug)->firstOrFail();

        return new ProductResource($product);
    }

    // Thêm sản phẩm
    public function store(StoreProductRequest $request)
    {
        $data = $request->validated();
        $imagePath = null;

        try {
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')
                    ->store('products', 'public');

                if (!$imagePath) {
                    throw new \RuntimeException(
                        'Không thể lưu ảnh sản phẩm.'
                    );
                }
            }

            $product = DB::transaction(function () use ($data, $imagePath) {
                $product = new Product();

                $this->saveProduct($product, $data);

                if ($imagePath) {
                    $product->images()->create([
                        'image' => $imagePath,
                        'is_primary' => true,
                    ]);
                }

                ProductVariant::create([
                    'product_id' => $product->id,
                    'size' => $data['size'] ?? 'Free Size',
                    'color' => $data['color'] ?? 'Mặc định',
                    'stock_quantity' => $data['stock_quantity'],
                ]);

                return $product;
            });
        } catch (\Throwable $e) {
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            throw $e;
        }

        $product->load([
            'category',
            'brand',
            'primaryImage',
        ]);

        return (new ProductResource($product))
            ->response()
            ->setStatusCode(201);
    }

    // Cập nhật sản phẩm
    public function update(
        StoreProductRequest $request,
        Product $product
    ): ProductResource {
        $this->saveProduct($product, $request->validated());

        $product->load([
            'category',
            'brand',
            'primaryImage',
        ]);

        return new ProductResource($product);
    }

    // Xóa mềm sản phẩm
    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json([
            'message' => 'Đã chuyển sản phẩm vào thùng rác.',
        ]);
    }

    // Danh sách sản phẩm trong thùng rác
    public function trash(Request $request): AnonymousResourceCollection
    {
        $perPage = min(100, max(1, (int) $request->query('per_page', 8)));

        $products = Product::onlyTrashed()
            ->with([
                'category',
                'brand',
                'primaryImage',
            ])
            ->orderByDesc('deleted_at')
            ->orderByDesc('id')
            ->paginate($perPage);

        return ProductResource::collection($products);
    }

    // Khôi phục sản phẩm
    public function restore(int $id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);

        $product->restore();

        $product->load([
            'category',
            'brand',
            'primaryImage',
        ]);

        return (new ProductResource($product))
            ->additional([
                'message' => 'Khôi phục sản phẩm thành công.',
            ]);
    }

    // Xóa vĩnh viễn sản phẩm
    public function forceDestroy(int $id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);

        $product->forceDelete();

        return response()->json([
            'message' => 'Đã xóa vĩnh viễn sản phẩm.',
        ]);
    }

    // Lưu thông tin sản phẩm
    private function saveProduct(Product $product, array $data): void
    {
        $product->forceFill(
            Arr::only($data, [
                'slug',
                'category_id',
                'brand_id',
                'sku',
                'price',
                'sale_price',
                'description',
                'material',
                'gender',
                'is_featured',
                'view_count',
            ]) + [
                'product_name' => $data['name'],
                'status' => $data['status'] ? 'active' : 'hidden',
            ]
        )->save();
    }
}