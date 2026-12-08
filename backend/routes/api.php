<?php
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/categories', [CategoryController::class, 'index']);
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
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/categories/slug/{slug}', [CategoryController::class, 'slug']);

Route::get('/brands', [BrandController::class, 'index']);
Route::get('/brands/{id}', [BrandController::class, 'show']);
Route::get('/brands/slug/{slug}', [BrandController::class, 'slug']);

<<<<<<< HEAD
route::get('/products', [\App\Http\Controllers\Api\ProductController::class, 'index']);
route::get('/products/{id}', [\App\Http\Controllers\Api\ProductController::class, 'show']);
route::get('/products/slug/{slug}', [\App\Http\Controllers\Api\ProductController::class, 'slug']);

Route::delete('/categories/{id}/force', [CategoryController::class, 'forceDestroy']);
Route::get('/categories/trash', [CateogoryController::class, 'trash']);
Route::get('/categories/{id}', [CategryController::class, 'show'])->whereNumber('id');
Route::patch('/categories/{id}/restore', [CategoryController::class, 'restore'])->whereNumber('id');

Route::get('/brands/trash', [BrandController::class, 'trash']);
Route::get('/brands/{id}', [BrandController::class, 'show'])->whereNumber('id');
Route::patch('/brands/{id}/restore', [BrandController::class, 'restore']);
Route::delete('/brands/{brand}', [BrandController::class, 'destroy']);
Route::delete('/brands/{id}/force', [BrandController::class, 'forceDestroy']);
=======
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::get('/products/slug/{slug}', [ProductController::class, 'slug']);
>>>>>>> a1a248204608951587818852c32338645878430