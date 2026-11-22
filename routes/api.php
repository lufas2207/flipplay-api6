
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CollectionController;

// CRUD Media
Route::apiResource('media', MediaController::class);

// Register dan Login (tanpa login terlebih dahulu)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Endpoint yang membutuhkan autentikasi
Route::middleware('auth:sanctum')->group(function () {

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // Custom Action Collection
    Route::post('/collections', [CollectionController::class, 'store']);
    Route::delete('/collections/{media}', [CollectionController::class, 'destroy']);

    // Mendapatkan informasi user yang sedang login
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
