<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Models\Category;

class CategoryController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        // Lấy danh sách danh mục từ cơ sở dữ liệu
        $categories = Category::Active()
        ->whereNull('parent_id') // Chỉ lấy các danh mục cha (không có parent_id)
        ->with(['children' => fn ($query) => $query->orderBy('sort_order')]) // Lấy các danh mục con liên quan
        ->orderBy('sort_order') // Sắp xếp theo sort_order
        ->get();
        // Trả về danh sách danh mục dưới dạng JSON
        return CategoryResource::collection($categories);
    }
}