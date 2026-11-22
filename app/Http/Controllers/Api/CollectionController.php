<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Models\User;

class CollectionController extends Controller
{
    // Menambahkan media ke koleksi pengguna
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'media_id' => [
                'required',
                'integer',
                'exists:media,id',
            ],
            'status' => [
                'required',
                Rule::in(['planned', 'watching', 'completed']),
            ],
        ]);

        /** @var User $user */
$user = Auth::user();

        $user->media()->syncWithoutDetaching([
            $validated['media_id'] => [
                'status' => $validated['status'],
            ],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil ditambahkan ke koleksi',
            'data' => [
                'media_id' => $validated['media_id'],
                'status' => $validated['status'],
            ],
        ], 201);
    }

    // Menghapus media dari koleksi pengguna
    public function destroy(Media $media): JsonResponse
    {
        /** @var User $user */
$user = Auth::user();

        $deleted = $user->media()->detach($media->id);

        if ($deleted === 0) {
            return response()->json([
                'success' => false,
                'message' => 'Media tidak ditemukan dalam koleksi',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil dihapus dari koleksi',
        ], 200);
    }
}
