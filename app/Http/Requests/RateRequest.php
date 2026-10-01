<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class RateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'overall' => ['required', 'integer', 'min:1', 'max:5'],
            'gameplay' => ['filled', 'nullable', 'integer', 'min:1', 'max:5'],
            'visuals' => ['filled', 'nullable', 'integer', 'min:1', 'max:5'],
            'audio' => ['filled', 'nullable', 'integer', 'min:1', 'max:5'],
            'narrative' => ['filled', 'nullable', 'integer', 'min:1', 'max:5'],
        ];
    }
}
