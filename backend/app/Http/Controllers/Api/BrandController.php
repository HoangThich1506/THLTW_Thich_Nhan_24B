<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBrandRequest;
use Illuminate\Support\Arr;
use Illuminate\Http\Request;
use App\Models\brand as Brand;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Http\Resources\BrandResource;
use Illuminate\Support\Facades\DB;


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

    public function store(StoreBrandRequest $request)
    {
        $brand = new Brand();
        $this->saveBrand($brand, $request->validated());

        return (new BrandResource($brand))->response()->setStatusCode(201);
    }

    public function update(StoreBrandRequest $request, Brand $brand): BrandResource
    {
        $this->saveBrand($brand, $request->validated());

        return new BrandResource($brand);
    }
    //xoa mem
    public function destroy(Brand $brand)
    {
        if (DB::table('products')->where('brand_id', $brand->id)->exists()) {
            return response()->json([
                'message' => 'Thương hiệu đang có sản phẩm, không thể xóa.'
            ], 409);
        }

        $brand->delete();

        return response()->noContent();
    }
    //xoa cung
    public function forceDestroy($id)
    {
        $brand = Brand::onlyTrashed()->findOrFail($id);

        $brand->forceDelete();

        return response()->noContent();
    }
    //thung rac
    public function trash()
    {
    $brands = Brand::onlyTrashed()->get();

    if ($brands->isEmpty()) {
        return response()->json([
            'message' => 'Thùng rác thương hiệu đang trống.',
            'data' => [],
        ]);
    }
    return BrandResource::collection($brands);
    }
    //khoi phuc thuong hieu da xoa mem
    public function restore(int $id)
    {
        $brand = Brand::onlyTrashed()->findOrFail($id);
        $brand->restore();

        return new BrandResource($brand);
    }

    private function saveBrand(Brand $brand, array $data): void
    {
        $brand->forceFill(Arr::only($data, ['slug', 'status', 'logo', 'description']) + [
            'brand_name' => $data['name'],
        ])->save();
    }
}
