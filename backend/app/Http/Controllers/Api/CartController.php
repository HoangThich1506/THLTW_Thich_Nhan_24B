<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;
use Illuminate\Http\Request;

class CartController extends Controller
{
    // Lấy hoặc tạo giỏ hàng của người dùng
    private function getCart()
    {
        return Cart::firstOrCreate([
            'user_id' => auth()->id(),
        ]);
    }

    // 1. Xem giỏ hàng
    public function index()
    {
        $cart = $this->getCart();

        $cart->load('cartItems.variant.product');

        $totalQuantity = $cart->cartItems->sum('quantity');

        $totalPrice = $cart->cartItems->sum(function ($item) {
            $product = $item->variant->product;

            $price = $product->sale_price > 0
                ? $product->sale_price
                : $product->price;

            return $price * $item->quantity;
        });

        return response()->json([
            'success' => true,
            'message' => 'Lấy giỏ hàng thành công.',
            'data' => [
                'cart' => $cart,
                'total_quantity' => $totalQuantity,
                'total_price' => $totalPrice,
            ],
        ]);
    }

    // 2. Thêm sản phẩm vào giỏ hàng
    public function add(Request $request)
    {
        $request->validate([
            'variant_id' => 'required|exists:product_variants,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $variant = ProductVariant::with('product')
            ->findOrFail($request->variant_id);

        if (!$variant->product || $variant->product->status !== 'active') {
            return response()->json([
                'success' => false,
                'message' => 'Sản phẩm hiện không khả dụng.',
            ], 422);
        }

        $cart = $this->getCart();

        $cartItem = CartItem::where('cart_id', $cart->id)
            ->where('variant_id', $variant->id)
            ->first();

        $newQuantity = $request->quantity;

        if ($cartItem) {
            $newQuantity += $cartItem->quantity;
        }

        if ($newQuantity > $variant->stock_quantity) {
            return response()->json([
                'success' => false,
                'message' => 'Số lượng vượt quá tồn kho.',
            ], 422);
        }

        if ($cartItem) {
            $cartItem->update([
                'quantity' => $newQuantity,
            ]);
        } else {
            $cartItem = CartItem::create([
                'cart_id' => $cart->id,
                'variant_id' => $variant->id,
                'quantity' => $newQuantity,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Thêm sản phẩm vào giỏ hàng thành công.',
            'data' => $cartItem->load('variant.product'),
        ], 201);
    }

    // 3. Cập nhật số lượng
    public function update(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cart = $this->getCart();

        $cartItem = $cart->cartItems()
            ->with('variant')
            ->find($id);

        if (!$cartItem) {
            return response()->json([
                'success' => false,
                'message' => 'Sản phẩm không tồn tại trong giỏ hàng.',
            ], 404);
        }

        if ($request->quantity > $cartItem->variant->stock_quantity) {
            return response()->json([
                'success' => false,
                'message' => 'Số lượng vượt quá tồn kho.',
            ], 422);
        }

        $cartItem->update([
            'quantity' => $request->quantity,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Cập nhật giỏ hàng thành công.',
            'data' => $cartItem->load('variant.product'),
        ]);
    }

    // 4. Xóa một sản phẩm
    public function remove($id)
    {
        $cart = $this->getCart();

        $cartItem = $cart->cartItems()->find($id);

        if (!$cartItem) {
            return response()->json([
                'success' => false,
                'message' => 'Sản phẩm không tồn tại trong giỏ hàng.',
            ], 404);
        }

        $cartItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Xóa sản phẩm khỏi giỏ hàng thành công.',
        ]);
    }

    // 5. Xóa toàn bộ giỏ hàng
    public function clear()
    {
        $cart = $this->getCart();

        $cart->cartItems()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Đã xóa toàn bộ giỏ hàng.',
        ]);
    }
}
