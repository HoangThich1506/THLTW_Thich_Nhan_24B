<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string,mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,

            'name' => $this->product_name,
            'slug' => $this->slug,
            'sku' => $this->sku,

            'status' => $this->status,

            'category_id' => $this->category_id,
            'category' => $this->whenLoaded('category'),

            'brand_id' => $this->brand_id,
            'brand' => $this->whenLoaded('brand'),

            'price' => $this->price,
            'sale_price' => $this->sale_price,

            'description' => $this->description,
            'material' => $this->material,
            'gender' => $this->gender,

            'is_featured' => $this->is_featured,

            'image' => $this->primaryImage?->image,
        ];
    }
}
