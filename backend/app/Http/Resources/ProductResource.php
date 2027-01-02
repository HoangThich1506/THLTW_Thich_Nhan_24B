<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
use App\Models\ProductVariant;

class ProductResource extends JsonResource
{
    public function toArray($request): array
    {
        $image = $this->primaryImage?->image;

        return [
            'id' => $this->id,

            'name' => $this->product_name,

            'slug' => $this->slug,

            'sku' => $this->sku,

            'category_id' => $this->category_id,

            'category' => $this->whenLoaded(
                'category',
                fn () => new CategoryResource($this->category)
            ),

            'brand_id' => $this->brand_id,

            'brand' => $this->whenLoaded(
                'brand',
                fn () => new BrandResource($this->brand)
            ),

            'price' => $this->price,

            'sale_price' => $this->sale_price,

            'description' => $this->description,

            'material' => $this->material,

            'gender' => $this->gender,

            'is_featured' => $this->is_featured,

            'status' => $this->status,

            // Tổng số lượng tồn kho
            'stock_quantity' =>
                ProductVariant::where(
                    'product_id',
                    $this->id
                )->sum('stock_quantity'),

            // Đường dẫn hình ảnh
            'image' => $image
                ? (
                    str_starts_with($image, 'https://') ||
                    str_starts_with($image, 'http://')
                        ? $image
                        : Storage::disk('public')->url($image)
                )
                : null,
        ];
    }
}