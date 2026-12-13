<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


class product extends Model
{
    protected function casts(): array
    {
        return [
            'id' => 'integer',
            'category_id' => 'integer',
            'brand_id' => 'integer',
            'price' => 'float',
            'stock_quantity' => 'integer',
            
        ];
    }
    protected function status(): Attribute
    {
        return Attribute::get(fn (?string $value): bool => $value === 'active');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    public function brand()
    {
        return $this->belongsTo(brand::class);
    }
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
        public function pagination($perPage = 2)
    {
        return $this->paginate($perPage);
    }
    use SoftDeletes;
}
