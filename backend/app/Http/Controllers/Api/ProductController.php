<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\ProductResource;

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
}
