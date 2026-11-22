<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMediaRequest;
use App\Http\Requests\UpdateMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class MediaController extends Controller
{
    // Menampilkan semua data media
    public function index(): AnonymousResourceCollection
    {
        $media = Media::with('users')->latest()->get();

        return MediaResource::collection($media);
    }

    // Menambahkan media baru
    public function store(StoreMediaRequest $request): MediaResource
    {
        $media = Media::create($request->validated());

        return new MediaResource($media);
    }

    // Menampilkan detail media berdasarkan ID
    public function show(string $id): MediaResource
    {
        $media = Media::with('users')->findOrFail($id);

        return new MediaResource($media);
    }

    // Memperbarui data media
    public function update(
        UpdateMediaRequest $request,
        string $id
    ): MediaResource {
        $media = Media::findOrFail($id);

        $media->update($request->validated());

        $media->load('users');

        return new MediaResource($media);
    }

    // Menghapus media
    public function destroy(string $id): JsonResponse
    {
        $media = Media::findOrFail($id);

        $media->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil dihapus'
        ], 200);
    }
}
