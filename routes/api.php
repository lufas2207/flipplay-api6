
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CollectionController;

// Register dan Login
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Media yang bisa dilihat semua pengguna
Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{medium}', [MediaController::class, 'show']);

// Fitur yang membutuhkan login
Route::middleware('auth:sanctum')->group(function () {

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // Informasi pengguna
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Koleksi pengguna
    Route::post('/collections', [CollectionController::class, 'store']);
    Route::delete('/collections/{media}', [CollectionController::class, 'destroy']);

    // Khusus Creator
    Route::middleware('creator')->group(function () {
        Route::post('/media', [MediaController::class, 'store']);
        Route::put('/media/{medium}', [MediaController::class, 'update']);
        Route::patch('/media/{medium}', [MediaController::class, 'update']);
        Route::delete('/media/{medium}', [MediaController::class, 'destroy']);
    });
});
