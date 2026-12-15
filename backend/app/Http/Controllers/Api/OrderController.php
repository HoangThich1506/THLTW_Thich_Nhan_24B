<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $orders = Order::where('user_id', $request->user()->id)
            ->orderByDesc('id')
            ->get([
                'id',
                'order_code',
                'total_amount',
                'order_status',
                'payment_status',
                'created_at',
            ]);

        return response()->json(['data' => $orders]);
    }
//ordel detail
    public function show(Request $request, int $id): JsonResponse
    {
        $order = Order::where('user_id', $request->user()->id)
            ->with('items')
            ->findOrFail($id);

        return response()->json(['data' => $order]);
    }




    public function updateStatus(Request $request, int $id): JsonResponse
{
    $data = $request->validate([
        'status' => ['required', 'string', 'in:confirmed,shipping,paid'],
    ]);

    $nextStatus = $data['status'];
    $order = Order::findOrFail($id);

    $currentStatus = match ($nextStatus) {
        'confirmed' => 'pending',
        'shipping' => 'confirmed',
        'paid' => 'shipping',
    };

    $changes = $nextStatus === 'paid'
        ? ['order_status' => 'completed', 'payment_status' => 'paid']
        : ['order_status' => $nextStatus];

    $updated = Order::whereKey($id)
        ->where('order_status', $currentStatus)
        ->update($changes);

    if ($updated === 0) {
        return response()->json([
            'message' => 'Đơn hàng không thể chuyển sang trạng thái này.',
        ], 409);
    }

    return response()->json(['data' => $order->refresh()]);
}



public function cancel(Request $request, int $id): JsonResponse
{
    $userId = $request->user()->id;
    $order = Order::where('user_id', $userId)->findOrFail($id);

    $updated = Order::whereKey($id)
        ->where('user_id', $userId)
        ->where('order_status', 'pending')
        ->update(['order_status' => 'cancelled']);

    if ($updated === 0) {
        return response()->json([
            'message' => 'Chỉ có thể hủy đơn chưa xác nhận.',
        ], 409);
    }

    return response()->json([
        'message' => 'Hủy đơn thành công.',
        'data' => $order->refresh(),
    ]);
}
}