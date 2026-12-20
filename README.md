# FlipPlay

FlipPlay merupakan aplikasi katalog media hiburan yang menyediakan informasi anime, manga, dan drama. Aplikasi ini memiliki fitur autentikasi pengguna, koleksi pribadi, serta Creator Studio untuk mengelola konten media.

## Teknologi

- Laravel 12
- PHP
- SQLite
- Laravel Sanctum
- JavaScript
- Axios
- Tailwind CSS
- Vite
- Postman

## Fitur Utama

### Autentikasi
- Registrasi akun.
- Login dan logout.
- Autentikasi menggunakan Laravel Sanctum.
- Menampilkan informasi pengguna yang sedang login.

### Katalog Media
- Menampilkan seluruh media.
- Melihat detail media.
- Menampilkan judul, jenis, sinopsis, tahun rilis, dan gambar cover.

### Creator Studio
- Menambahkan media.
- Mengunggah gambar cover.
- Mengubah data media.
- Menghapus media.
- Akses khusus untuk pengguna dengan role `creator`.

### Koleksi Pengguna
- Menambahkan media ke koleksi pribadi.
- Menghapus media dari koleksi pribadi.

## Persyaratan

Pastikan perangkat sudah memiliki:
- PHP
- Composer
- Node.js dan npm
- SQLite
- Git (jika menggunakan repository)

## Instalasi

### 1. Clone Repository

```bash
git clone URL_REPOSITORY
cd flipplay-api
```

### 2. Install Dependensi

```bash
composer install
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`:

```bash
copy .env.example .env
```

Buat application key:

```bash
php artisan key:generate
```

### 4. Siapkan Database

Pastikan konfigurasi database pada `.env` menggunakan SQLite.

```env
DB_CONNECTION=sqlite
```

Pastikan file database SQLite tersedia pada:

`database/database.sqlite`

Jika belum tersedia, buat file kosong dengan nama `database.sqlite` di folder `database`.

Jalankan migrasi:

```bash
php artisan migrate
```

### 5. Siapkan Penyimpanan Gambar

```bash
php artisan storage:link
```

### 6. Jalankan Aplikasi

Jalankan server Laravel:

```bash
php artisan serve
```

Buka terminal baru dan jalankan Vite:

```bash
npm run dev
```

Buka aplikasi melalui:

`http://127.0.0.1:8000`

Pada Windows PowerShell, gunakan `npm.cmd install` dan `npm.cmd run dev` jika perintah npm biasa terhalang kebijakan eksekusi.

## Role Pengguna

| Role | Hak Akses |
|---|---|
| User | Melihat katalog, mengelola koleksi pribadi, dan menggunakan fitur akun. |
| Creator | Seluruh akses User serta mengelola konten melalui Creator Studio. |

### Akun Creator Demonstrasi Lokal

| Keterangan | Data |
|---|---|
| Email | creator@flipplay.com |
| Password | creator123 |
| Role | creator |

Pengguna biasa dapat membuat akun melalui halaman registrasi.

## Dokumentasi API

Dokumentasi endpoint API tersedia di:

`docs/API.md`

Postman Collection tersedia di:

`postman/FlipPlay.postman_collection.json`

Base URL API lokal:

`http://127.0.0.1:8000/api`

## Autentikasi API

FlipPlay menggunakan Laravel Sanctum dengan Bearer Token.

Endpoint yang membutuhkan autentikasi harus menyertakan header:

```http
Accept: application/json
Authorization: Bearer TOKEN_ANDA
```

Token diperoleh setelah pengguna berhasil login.

## Catatan

- Katalog media dapat diakses tanpa login.
- Pengelolaan media hanya dapat dilakukan oleh Creator yang sudah login.
- Gambar cover dapat diunggah menggunakan `multipart/form-data`.
- File `.env` tidak boleh diunggah ke repository publik karena berisi konfigurasi aplikasi.

## Pengembang

FlipPlay dikembangkan sebagai proyek praktikum Pemrograman Web.
