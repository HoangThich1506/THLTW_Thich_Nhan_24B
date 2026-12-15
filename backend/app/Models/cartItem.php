<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CartItem extends Model
{
    protected $table = 'cart_items';

    public $timestamps = false;

    protected $fillable = [
        'cart_id',
        'variant_id',
        'quantity',
    ];

    protected $casts = [
        'quantity' => 'integer',
    ];

    // Thuộc về giỏ hàng
    public function cart()
    {
        return $this->belongsTo(Cart::class, 'cart_id');
    }

    // Thuộc về biến thể sản phẩm
    public function variant()
    {
        return $this->belongsTo(ProductVariant::class, 'variant_id');
    }
}