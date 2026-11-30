<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Brand;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\BrandResource;

class BrandController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = $request->query('per_page', 2);
        $brands = Brand::Active()
            ->orderBy('brand_name')
            ->paginate($perPage);
        return BrandResource::collection($brands);
    }
    public function show($id): BrandResource
    {
        $brand = Brand::findOrFail($id);
        return new BrandResource($brand);
    }
    public function slug($slug): BrandResource
    {
        $brand = Brand::where('slug', $slug)->firstOrFail();
        return new BrandResource($brand);
    }
}
