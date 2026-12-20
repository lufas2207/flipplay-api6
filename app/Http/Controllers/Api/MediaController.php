<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMediaRequest;
use App\Http\Requests\UpdateMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    // Menampilkan semua data media
    public function index(): AnonymousResourceCollection
    {
        $media = Media::with('users')->latest()->get();

        return MediaResource::collection($media);
    }

    // Menambahkan media baru beserta gambar cover
    public function store(StoreMediaRequest $request): JsonResponse
    {
        $data = $request->validated();

        unset($data['image']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('media', 'public');

            $data['image_url'] = asset('storage/' . $path);
        }

        $media = Media::create($data);

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(201);
    }

    // Menampilkan detail media berdasarkan ID
    public function show(string $id): MediaResource
    {
        $media = Media::with('users')->findOrFail($id);

        return new MediaResource($media);
    }

    // Memperbarui data media dan gambar cover
    public function update(
        UpdateMediaRequest $request,
        string $id
    ): MediaResource {
        $media = Media::findOrFail($id);

        $data = $request->validated();

        unset($data['image']);

        if ($request->hasFile('image')) {
            // Hapus gambar lama jika tersimpan di server lokal
            $this->deleteStoredImage($media->image_url);

            $path = $request->file('image')->store('media', 'public');

            $data['image_url'] = asset('storage/' . $path);
        }

        $media->update($data);

        $media->load('users');

        return new MediaResource($media);
    }

    // Menghapus media
    public function destroy(string $id): JsonResponse
    {
        $media = Media::findOrFail($id);

        // Hapus gambar cover dari penyimpanan lokal
        $this->deleteStoredImage($media->image_url);

        $media->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil dihapus'
        ], 200);
    }

    // Menghapus file gambar lokal
    private function deleteStoredImage(?string $imageUrl): void
    {
        if (!$imageUrl) {
            return;
        }

        $path = parse_url($imageUrl, PHP_URL_PATH);

        if (!$path || !str_starts_with($path, '/storage/media/')) {
            return;
        }

        $filePath = substr($path, strlen('/storage/'));

        Storage::disk('public')->delete($filePath);
    }
}
