<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $mediaId = $this->route('medium');

        return [
            'title' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                Rule::unique('media', 'title')->ignore($mediaId),
            ],

            'type' => 'sometimes|required|in:anime,manga,drama',

            'synopsis' => 'sometimes|nullable|string',

            'image_url' => 'sometimes|nullable|url|max:2048',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',

            'release_year' => 'sometimes|nullable|integer|min:1900|max:2155',
        ];
    }
}
