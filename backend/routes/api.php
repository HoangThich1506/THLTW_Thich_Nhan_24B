<?php
use App\Http\Controllers\Api\CategoryController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/categories', [CategoryController::class, 'index']);
Route::post('/categories', [CategoryController::class, 'store']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/categories/slug/{slug}', [CategoryController::class, 'slug']);

route::get('/brands', [\App\Http\Controllers\Api\BrandController::class, 'index']);
route::get('/brands/{id}', [\App\Http\Controllers\Api\BrandController::class, 'show']);
route::get('/brands/slug/{slug}', [\App\Http\Controllers\Api\BrandController::class, 'slug']);

route::get('/products', [\App\Http\Controllers\Api\ProductController::class, 'index']);
route::get('/products/{id}', [\App\Http\Controllers\Api\ProductController::class, 'show']);
route::get('/products/slug/{slug}', [\App\Http\Controllers\Api\ProductController::class, 'slug']);