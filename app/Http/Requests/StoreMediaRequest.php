<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => [
                'required',
                'string',
                'max:255',
                Rule::unique('media', 'title'),
            ],
            'type' => 'required|in:anime,manga,drama',
            'synopsis' => 'nullable|string',
            'image_url' => 'nullable|url|max:2048',
            'release_year' => 'nullable|integer|min:1900|max:2155',
        ];
    }
}
