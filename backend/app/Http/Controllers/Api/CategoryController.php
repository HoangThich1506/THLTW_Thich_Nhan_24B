<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use App\Models\Category;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\StoreCategoryRequest;
use Illuminate\Database\QueryException;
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

    public function store(StoreCategoryRequest $request)
    {
        $data = $request->validated();

        $category = new Category();
        $category->category_name = $data['name'];
        $category->slug = $data['slug'];
        $category->parent_id = $data['parent_id'] ?? null;
        $category->sort_order = $data['sort_order'] ?? 0;
        $category->status = $data['status'];
        $category->save();

        return (new CategoryResource($category))->response()->setStatusCode(201);
    }

    public function update(StoreCategoryRequest $request, Category $category): CategoryResource
    {
        $data = $request->validated();

        $category->category_name = $data['name'];
        $category->slug = $data['slug'];
        $category->sort_order = $data['sort_order'] ?? $category->sort_order;
        $category->status = $data['status'];
        $category->save();

        return new CategoryResource($category);
    }

    private function hasProducts(Category $category): bool
    {
        return DB::table('products')->where('category_id', $category->id)->exists();
    }
    public function destroy(Category $category)
    {
        if($this->hasProducts($category)){
            return response()->json(['message' => 'Danh muc co san pham ton tai.'], 409);
        }
        $category->delete();
        return response()->noContent();
    }
    public function forceDestroy(int $id)
    {
        $category = Category::onlyTrashed()->findOrFail($id);
        $hasChildren = DB::table('categories')->where('parent_id', $id)->exists();
    
    if($hasChildren || $this->hasProducts($category)){
        return response()->json(['message' => 'Danh mục có danh mục con hoặc sản phẩm tồn tại.'], 409);
    }
    try{
        $category->forceDelete(); // Xóa cứng
    } catch (QueryException $e) {
        if ((int) ($e->errorInfo[1] ?? 0) !== 1451) {
            throw $e;
        }
        return response()->json(['message' => 'Danh mục còn dữ liệu liên kết.'], 409);
    }
    return response()->noContent();
    }


public function trash()
{
    $categories = Category::onlyTrashed()->get();

    if ($categories->isEmpty()) {
        return response()->json([
            'message' => 'Thùng rác danh mục đang trống.',
            'data' => [],
        ]);
    }

    return CategoryResource::collection($categories);
}

public function restore(int $id)
{
    $category = Category::onlyTrashed()->findOrFail($id);
    $category->restore();

    return new CategoryResource($category);
}
}

