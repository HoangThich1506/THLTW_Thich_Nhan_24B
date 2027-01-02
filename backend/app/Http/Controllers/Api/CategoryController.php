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
    // Danh sách danh mục dành cho quản trị viên
public function adminIndex(Request $request)
{
    // Số dòng mỗi trang
    $perPage = min(
        100,
        max(1, (int) $request->query('per_page', 5))
    );

    // Từ khóa tìm kiếm
    $keyword = trim((string) $request->query('keyword', ''));

    // Lấy danh sách danh mục
    $query = Category::query();

    // Tìm kiếm theo tên hoặc slug
    if ($keyword !== '') {
        $query->where(function ($q) use ($keyword) {
            $q->where(
                'category_name',
                'like',
                '%' . $keyword . '%'
            )->orWhere(
                'slug',
                'like',
                '%' . $keyword . '%'
            );
        });
    }

    // Sắp xếp và phân trang
    $categories = $query
        ->orderByDesc('id')
        ->paginate($perPage);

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

    // Cập nhật danh mục
public function update(
    StoreCategoryRequest $request,
    Category $category
): CategoryResource {

    $data = $request->validated();

    // Kiểm tra danh mục cha
    if (!empty($data['parent_id'])) {
        $parent = Category::find($data['parent_id']);

        if (
            !$parent ||
            $parent->parent_id !== null ||
            $parent->id === $category->id ||
            $category->children()->exists()
        ) {
            throw \Illuminate\Validation\ValidationException::withMessages([
                'parent_id' => [
                    'Danh mục cha không hợp lệ.'
                ],
            ]);
        }
    }

    $category->category_name = $data['name'];

    $category->slug = $data['slug'];

    $category->parent_id = $data['parent_id'] ?? null;

    $category->status = $data['status'];

    $category->save();

    return new CategoryResource($category);
}
   public function destroy(Category $category)
    {
        // Không xóa nếu danh mục đang có sản phẩm
        if (DB::table('products')->where('category_id', $category->id)->exists()) {
            return response()->json([
                'message' => 'Danh mục đang có sản phẩm, không thể xóa.'
            ], 409);
        }

        $category->delete();

        return response()->noContent();
    }

    // Xem danh mục trong thùng rác
        public function trash()
        {
            $categories = Category::onlyTrashed()->get();

            return CategoryResource::collection($categories);
        }

    // Khôi phục danh mục đã xóa mềm
    public function restore($id)
    {
        $category = Category::onlyTrashed()->findOrFail($id);

        $category->restore();

        return new CategoryResource($category);
    }

    public function forceDestroy($id)
    {
        $category = Category::onlyTrashed()->findOrFail($id);

        $category->forceDelete();

        return response()->noContent();
    }
}

