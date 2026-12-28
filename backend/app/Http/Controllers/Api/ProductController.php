<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use Illuminate\Support\Arr;
use Illuminate\Http\Request;
use App\Models\product as Product;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\ProductResource;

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
        $product = new Product();

        $this->saveProduct($product, $request->validated());

        $product->load(['category', 'brand', 'primaryImage']);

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
