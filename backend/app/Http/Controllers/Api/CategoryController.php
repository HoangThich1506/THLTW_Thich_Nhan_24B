<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = $request->query('per_page', 2);
        $categories = Category::Active()
        ->whereNull('parent_id') // Chỉ lấy các danh mục cha (không có parent_id)
        ->with(['children' => fn ($query)=> $query->orderBy('sort_order')]) // Lấy các danh mục con liên quan
        ->orderBy('sort_order') // Sắp xếp theo sort_order
        ->paginate($perPage); // Phân trang với số lượng danh mục trên mỗi trang
        // Trả về danh sách danh mục dưới dạng JSON
        return CategoryResource::collection($categories);
    }
    public function show($id): CategoryResource
    {
        // Lấy danh mục theo ID từ cơ sở dữ liệu
        $category = Category::with(['children' => fn ($query) => $query->orderBy('sort_order')])
            ->findOrFail($id);
        // Trả về danh mục dưới dạng JSON
        return new CategoryResource($category);
    }
    public function slug($slug): CategoryResource
    {
        // Lấy danh mục theo slug từ cơ sở dữ liệu
        $category = Category::where('slug', $slug)
            ->with(['children' => fn ($query) => $query->orderBy('sort_order')])
            ->firstOrFail();
        // Trả về danh mục dưới dạng JSON
        return new CategoryResource($category);
    }
}   