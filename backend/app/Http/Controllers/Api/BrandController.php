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
        $brands = Brand::Active()
            ->orderBy('brand_name')
            ->get();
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
