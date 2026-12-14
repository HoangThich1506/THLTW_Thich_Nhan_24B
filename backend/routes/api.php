<?php
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;
use App\Http\Controllers\Api\MemberAuthController;
use App\Http\Controllers\Api\ResetPasswordController;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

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
}

Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/categories/slug/{slug}', [CategoryController::class, 'slug']);

route::get('/brands', [\App\Http\Controllers\Api\BrandController::class, 'index']);
route::get('/brands/{id}', [\App\Http\Controllers\Api\BrandController::class, 'show']);
route::get('/brands/slug/{slug}', [\App\Http\Controllers\Api\BrandController::class, 'slug']);

route::get('/products', [\App\Http\Controllers\Api\ProductController::class, 'index']);
route::get('/products/{id}', [\App\Http\Controllers\Api\ProductController::class, 'show']);
route::get('/products/slug/{slug}', [\App\Http\Controllers\Api\ProductController::class, 'slug']);

Route::delete('/categories/{id}/force', [CategoryController::class, 'forceDestroy']);
Route::get('/categories/trash', [CategoryController::class, 'trash']);
Route::get('/categories/{id}', [CategoryController::class, 'show'])->whereNumber('id');
Route::patch('/categories/{id}/restore', [CategoryController::class, 'restore'])->whereNumber('id');

Route::get('/brands/trash', [BrandController::class, 'trash']);
Route::get('/brands/{id}', [BrandController::class, 'show'])->whereNumber('id');
Route::patch('/brands/{id}/restore', [BrandController::class, 'restore']);

Route::post('/auth/register', [MemberAuthController::class, 'register']);

Route::post('/auth/login', [MemberAuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::patch('/auth/me', [MemberAuthController::class, 'updateProfile']);
    Route::get('/auth/me', [MemberAuthController::class, 'me']);
    Route::post('/auth/logout', [MemberAuthController::class, 'logout']);
});
Route::delete('/brands/{id}/force', [BrandController::class, 'forceDestroy']);
Route::patch('/brands/{id}/restore', [BrandController::class, 'restore'])->whereNumber('id');

Route::get('/products/trash', [ProductController::class, 'trash']);
Route::patch('/products/{id}/restore', [ProductController::class, 'restore'])->whereNumber('id');
Route::delete('/products/{id}/force', [ProductController::class, 'forceDestroy']);
route::get('/products/{id}', [ProductController::class, 'show'])->whereNumber('id');


// Gửi OTP về email
Route::post('/forgot-password', [ResetPasswordController::class, 'sendMail'])
    ->middleware('throttle:3,1');

// Xác thực OTP và đổi mật khẩu
Route::post('/reset-password', [ResetPasswordController::class, 'reset'])
    ->middleware('throttle:5,1');
