<?php

use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\MemberAuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ResetPasswordController;
use Illuminate\Http\Request;
use App\Http\Controllers\Api\OrderController;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Xem danh mục, thương hiệu và sản phẩm
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/slug/{slug}', [CategoryController::class, 'slug']);
Route::get('/categories/{id}', [CategoryController::class, 'show'])->whereNumber('id');

Route::get('/brands', [BrandController::class, 'index']);
Route::get('/brands/slug/{slug}', [BrandController::class, 'slug']);
Route::get('/brands/{id}', [BrandController::class, 'show'])->whereNumber('id');

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/slug/{slug}', [ProductController::class, 'slug']);
Route::get('/products/{id}', [ProductController::class, 'show'])->whereNumber('id');

// Quản lý danh mục, thương hiệu và sản phẩm
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::patch('/admin/orders/{id}/status', [OrderController::class, 'updateStatus'])
    ->whereNumber('id');
    if (app()->environment('local')) {
        Route::post('/categories', [CategoryController::class, 'store']);
        Route::put('/categories/{category}', [CategoryController::class, 'update']);
        Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);

        Route::post('/brands', [BrandController::class, 'store']);
        Route::put('/brands/{brand}', [BrandController::class, 'update']);
        Route::delete('/brands/{brand}', [BrandController::class, 'destroy']);

        Route::post('/products', [ProductController::class, 'store']);
        Route::put('/products/{product}', [ProductController::class, 'update']);
        Route::delete('/products/{product}', [ProductController::class, 'destroy']);
        Route::get('/admin/categories', [CategoryController::class, 'adminIndex']);
    }

    Route::get('/categories/trash', [CategoryController::class, 'trash']);
    Route::patch('/categories/{id}/restore', [CategoryController::class, 'restore'])->whereNumber('id');
    Route::delete('/categories/{id}/force', [CategoryController::class, 'forceDestroy']);

    Route::get('/brands/trash', [BrandController::class, 'trash']);
    Route::patch('/brands/{id}/restore', [BrandController::class, 'restore'])->whereNumber('id');
    Route::delete('/brands/{id}/force', [BrandController::class, 'forceDestroy']);

    Route::get('/products/trash', [ProductController::class, 'trash']);
    Route::patch('/products/{id}/restore', [ProductController::class, 'restore'])->whereNumber('id');
    Route::delete('/products/{id}/force', [ProductController::class, 'forceDestroy']);
});

// Đăng ký và đăng nhập
Route::post('/auth/register', [MemberAuthController::class, 'register']);
Route::post('/auth/login', [MemberAuthController::class, 'login']);

// Xem hồ sơ, sửa hồ sơ và đăng xuất
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{id}', [OrderController::class, 'show'])->whereNumber('id');
    Route::patch('/orders/{id}/cancel', [OrderController::class, 'cancel'])->whereNumber('id');
    Route::get('/auth/me', [MemberAuthController::class, 'me']);
    Route::patch('/auth/me', [MemberAuthController::class, 'updateProfile']);
    Route::post('/auth/logout', [MemberAuthController::class, 'logout']);
});

// Gửi OTP và đặt lại mật khẩu
Route::post('/forgot-password', [ResetPasswordController::class, 'sendMail'])
    ->middleware('throttle:3,1');

Route::post('/reset-password', [ResetPasswordController::class, 'reset'])
    ->middleware('throttle:5,1');

// Quản lý giỏ hàng
use App\Http\Controllers\Api\CartController;

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/cart', [CartController::class, 'index']);

    Route::post('/cart/add', [CartController::class, 'add']);

    Route::put('/cart/update/{id}', [CartController::class, 'update']);

    Route::delete('/cart/remove/{id}', [CartController::class, 'remove']);

    Route::delete('/cart/clear', [CartController::class, 'clear']);

});