<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\support\Str;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $product = $this->route('product');
        $uniqueSlug = Rule::unique('products', 'slug');

        if ($product !== null) {
            $uniqueSlug->ignore($product);
        }

        return [
            'name' => ['required', 'string', 'max:200'],
            'slug' => ['required', 'string', 'max:220', $uniqueSlug],
            'status' => ['required', 'boolean'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['nullable', 'integer', 'exists:brands,id'],
            'price' => ['required', 'numeric', 'decimal:0,2', 'min:0', 'max:9999999999999.99'],
            'description' => ['nullable', 'string'],
            'image' => ['prohibited'],
            'stock_quantity' => ['prohibited'],
    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => $this->slug ?? Str::slug($this->name),
        ]);
    }
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string,ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $id = $this->route('product')?->id;
        return [
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['required', 'integer', 'exists:brands,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('products', 'slug')->ignore($id)],
            'status' => ['required', 'boolean'],
            'price' => ['required', 'numeric'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
            'stock_quantity' => ['required', 'integer'],
        ];
    }
    public function messages(): array
    {
        return [
            'category_id.required' => 'Vui lòng chọn danh mục.',
            'category_id.integer' => 'Danh mục phải là một số nguyên.',
            'category_id.exists' => 'Danh mục không tồn tại.',
            'brand_id.required' => 'Vui lòng chọn thương hiệu.',
            'brand_id.integer' => 'Thương hiệu phải là một số nguyên.',
            'brand_id.exists' => 'Thương hiệu không tồn tại.',
            'name.required' => 'Vui lòng nhập tên sản phẩm.',
            'name.string' => 'Tên sản phẩm phải là một chuỗi.',
            'name.max' => 'Tên sản phẩm không được vượt quá 255 ký tự.',
            'slug.unique' => 'Slug đã tồn tại.',
            'status.boolean' => 'Trạng thái phải là giá trị boolean.',
            'price.required' => 'Vui lòng nhập giá sản phẩm.',
            'price.numeric' => 'Giá sản phẩm phải là một số.',
            'description.string' => 'Mô tả sản phẩm phải là một chuỗi.',
            'image.image' => 'Ảnh sản phẩm phải là một tệp hình ảnh.',
            'image.max' => 'Ảnh sản phẩm không được vượt quá 2MB.',
            'stock_quantity.required' => 'Vui lòng nhập số lượng tồn kho.',
            'stock_quantity.integer' => 'Số lượng tồn kho phải là một số nguyên.',
        ];
    }
}
