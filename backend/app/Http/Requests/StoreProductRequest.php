<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    // Tự tạo slug nếu người dùng để trống
    protected function prepareForValidation(): void
    {
        if (!$this->filled('slug')) {
            $this->merge([
                'slug' => Str::slug((string) $this->name),
            ]);
        }
    }

    // Kiểm tra dữ liệu
    public function rules(): array
    {
        $id = $this->route('product')?->id;

        return [
            'name' => [
                'required',
                'string',
                'max:200',
            ],

            'slug' => [
                'required',
                'string',
                'max:220',
                Rule::unique('products', 'slug')->ignore($id),
            ],

            'category_id' => [
                'required',
                'integer',
                'exists:categories,id',
            ],

            'brand_id' => [
                'required',
                'integer',
                'exists:brands,id',
            ],

            'sku' => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('products', 'sku')->ignore($id),
            ],

            'price' => [
                'required',
                'numeric',
                'min:0',
            ],

            'sale_price' => [
                'nullable',
                'numeric',
                'min:0',
                'lte:price',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'stock_quantity' => [
                'required',
                'integer',
                'min:0',
            ],

            'size' => [
                'nullable',
                'string',
                'max:30',
            ],

            'color' => [
                'nullable',
                'string',
                'max:50',
            ],

            'image' => [
                'nullable',
                'image',
                'max:2048',
            ],

            'status' => [
                'required',
                'boolean',
            ],

            'is_featured' => [
                'nullable',
                'boolean',
            ],
        ];
    }

    // Thông báo lỗi
    public function messages(): array
    {
        return [
            'name.required' =>
                'Vui lòng nhập tên sản phẩm.',

            'slug.unique' =>
                'Slug đã tồn tại.',

            'sku.unique' =>
                'Mã sản phẩm đã tồn tại.',

            'category_id.required' =>
                'Vui lòng chọn danh mục.',

            'brand_id.required' =>
                'Vui lòng chọn thương hiệu.',

            'price.required' =>
                'Vui lòng nhập giá sản phẩm.',

            'price.min' =>
                'Giá sản phẩm không được âm.',

            'sale_price.lte' =>
                'Giá khuyến mãi không được lớn hơn giá bán.',

            'stock_quantity.required' =>
                'Vui lòng nhập số lượng tồn kho.',

            'image.image' =>
                'File phải là hình ảnh.',

            'image.max' =>
                'Hình ảnh không được vượt quá 2MB.',
        ];
    }
}