<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use Illuminate\Database\QueryException;
use Illuminate\Support\Arr;
use Illuminate\Http\Request;
use App\Models\product as Product;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\ProductResource;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = $request->query('per_page', 2);
        $products = Product::Active()
            ->orderBy('product_name')
            ->paginate($perPage);
        return ProductResource::collection($products);
    }

    public function show($id): ProductResource
    {
        $product = Product::findOrFail($id);
        return new ProductResource($product);
    }

    public function slug($slug): ProductResource
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        return new ProductResource($product);
    }

    public function store(StoreProductRequest $request)
    {
        $product = new Product();
        $this->saveProduct($product, $request->validated());

        return (new ProductResource($product))->response()->setStatusCode(201);
    }

    public function update(StoreProductRequest $request, Product $product): ProductResource
    {
        $this->saveProduct($product, $request->validated());

        return new ProductResource($product);
    }
    //xoa mem
    public function destroy(Product $product)
    {
        $product->delete();

        return response()->noContent();
    }
    //thung rac
    public function trash()
    {
        $products = Product::onlyTrashed()->get();
        return ProductResource::collection($products);
    }
    //khoi phuc
    public function restore(int $id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->restore();

        return new ProductResource($product);
    }
    //xoa cung
    public function forceDestroy($id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->forceDelete();

        return response()->noContent();
    }

    private function saveProduct(Product $product, array $data): void
    {
        $product->forceFill(Arr::only($data, [
            'slug', 'category_id', 'brand_id', 'price', 'description',
        ]) + [
            'product_name' => $data['name'],
            'status' => $data['status'] ? 'active' : 'hidden',
        ])->save();
    }
}
