<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string,mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->category_name,
            'slug' => $this->slug,
            'parent_id' => $this->parent_id,
            'status' => $this->status,
            'children' => CategoryResource::collection($this->whenLoaded('children')),
        ];
    }
}
