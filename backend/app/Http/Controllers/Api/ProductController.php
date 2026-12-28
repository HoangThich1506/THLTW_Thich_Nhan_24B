<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use Illuminate\Support\Arr;
use Illuminate\Http\Request;
use App\Models\product as Product;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\ProductResource;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    // Danh sách sản phẩm
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = $request->query('per_page', 10);

        $products = Product::with([
                'category',
                'brand',
                'primaryImage'
            ])
            ->active()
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
            'primaryImage'
        ])->findOrFail($id);

        return new ProductResource($product);
    }

    // Tìm sản phẩm theo slug
    public function slug($slug): ProductResource
    {
        $product = Product::with([
            'category',
            'brand',
            'primaryImage'
        ])->where('slug', $slug)->firstOrFail();

        return new ProductResource($product);
    }

   
   // Thêm sản phẩm
public function store(StoreProductRequest $request)
{
    $data = $request->validated();

    $imagePath = null;

    try {
        // Lưu hình ảnh vào thư mục storage
        if ($request->hasFile('image')) {
            $imagePath = $request
                ->file('image')
                ->store('products', 'public');

            if (!$imagePath) {
                throw new \RuntimeException(
                    'Không thể lưu ảnh sản phẩm.'
                );
            }
        }

        $product = DB::transaction(function () use (
            $data,
            $imagePath
        ) {
            // Lưu vào bảng products
            $product = new Product();

            $this->saveProduct($product, $data);

            // Lưu vào bảng product_images
            if ($imagePath) {
                $product->images()->create([
                    'image' => $imagePath,
                    'is_primary' => true,
                ]);
            }

            // Lưu vào bảng product_variants
            ProductVariant::create([
                'product_id' => $product->id,
                'size' => $data['size'] ?? 'Free Size',
                'color' => $data['color'] ?? 'Mặc định',
                'stock_quantity' => $data['stock_quantity'],
            ]);

            return $product;
        });

    } catch (\Throwable $e) {
        // Dọn ảnh nếu lưu database thất bại
        if ($imagePath) {
            Storage::disk('public')->delete($imagePath);
        }

        throw $e;
    }

    // Lấy lại thông tin sản phẩm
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
    public function update(StoreProductRequest $request, Product $product): ProductResource
    {
        $this->saveProduct($product, $request->validated());

        $product->load(['category', 'brand', 'primaryImage']);

        return new ProductResource($product);
    }

    // Xóa mềm
public function destroy(Product $product)
{
    $product->delete();

    return response()->noContent();
}

    // Thùng rác
    public function trash(): AnonymousResourceCollection
    {
        $products = Product::onlyTrashed()
            ->with(['category', 'brand', 'primaryImage'])
            ->get();

        return ProductResource::collection($products);
    }

    // Khôi phục
    public function restore(int $id): ProductResource
    {
        $product = Product::onlyTrashed()->findOrFail($id);

        $product->restore();
        $product->load(['category', 'brand', 'primaryImage']);

        return new ProductResource($product);
    }

    // Xóa vĩnh viễn
    public function forceDestroy($id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);

        $product->forceDelete();

        return response()->noContent();
    }

    // Lưu sản phẩm
    private function saveProduct(Product $product, array $data): void
    {
        $product->forceFill(Arr::only($data, [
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
        ])->save();
    }
}
