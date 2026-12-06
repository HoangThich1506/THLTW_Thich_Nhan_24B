<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $category = $this->route('category');
        $uniqueSlug = Rule::unique('categories', 'slug');

        if ($category !== null) {
            $uniqueSlug->ignore($category);
        }

        return [
            'name' => ['required', 'string', 'max:150'],
            'slug' => ['required', 'string', 'max:180', $uniqueSlug],
            'parent_id' => $category === null
                ? ['nullable', 'integer', 'exists:categories,id']
                : ['prohibited'],
            'sort_order' => ['nullable', 'integer'],
            'status' => ['required', 'boolean'],
        ];
    }
}
