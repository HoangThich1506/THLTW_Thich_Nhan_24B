<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\support\Str;

class StoreBrandRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $brand = $this->route('brand');
        $uniqueSlug = Rule::unique('brands', 'slug');

        if ($brand !== null) {
            $uniqueSlug->ignore($brand);
        }

        return [
            'name' => ['required', 'string', 'max:150'],
            'slug' => ['required', 'string', 'max:180', $uniqueSlug],
            'status' => ['required', 'boolean'],
            'logo' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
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
        $id = $this->route('brand')?->id;
        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('brands', 'slug')->ignore($id)],
            'status' => ['required', 'boolean'],
        ];
    }
    public function messages(): array
    { 
        
        return [
            'name.required' => 'Vui lòng nhập tên thương hiệu.',
            'name.string' => 'Tên thương hiệu phải là một chuỗi.',
            'name.max' => 'Tên thương hiệu không được vượt quá 255 ký tự.',
            'slug.unique' => 'Slug đã tồn tại.',
            'status.boolean' => 'Trạng thái phải là giá trị boolean.',
        ];    
    }
}
