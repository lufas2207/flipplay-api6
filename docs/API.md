
# Dokumentasi API FlipPlay

## Informasi Umum

| Keterangan | Nilai |
|---|---|
| Nama API | FlipPlay API |
| Framework | Laravel 12 |
| Autentikasi | Laravel Sanctum |
| Format data | JSON |
| Base URL lokal | `http://127.0.0.1:8000/api` |

Untuk endpoint yang membutuhkan autentikasi, gunakan header:

```http
Accept: application/json
Authorization: Bearer TOKEN_ANDA
```

## 1. Autentikasi

### Registrasi

- Method: `POST`
- Endpoint: `/register`
- Autentikasi: Tidak diperlukan.

Contoh body JSON:

```json
{
    "name": "Pengguna FlipPlay",
    "email": "user@example.com",
    "password": "password123",
    "password_confirmation": "password123"
}
```

### Login

- Method: `POST`
- Endpoint: `/login`
- Autentikasi: Tidak diperlukan.

Contoh body JSON:

```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

Login mengembalikan informasi pengguna dan token autentikasi.

### Logout

- Method: `POST`
- Endpoint: `/logout`
- Autentikasi: Diperlukan.

Logout menghapus token yang sedang digunakan.

### Informasi Pengguna

- Method: `GET`
- Endpoint: `/user`
- Autentikasi: Diperlukan.

Mengambil informasi pengguna berdasarkan token yang dikirim.

## 2. Media

### Melihat Semua Media

- Method: `GET`
- Endpoint: `/media`
- Autentikasi: Tidak diperlukan.

Mengambil daftar media yang tersedia.

### Melihat Detail Media

- Method: `GET`
- Endpoint: `/media/{id}`
- Autentikasi: Tidak diperlukan.

Contoh:

`GET /media/1`

### Menambahkan Media

- Method: `POST`
- Endpoint: `/media`
- Autentikasi: Creator.

Gunakan `multipart/form-data` untuk mengunggah gambar cover.

| Field | Tipe | Ketentuan |
|---|---|---|
| title | Text | Wajib, maksimal 255 karakter, harus unik |
| type | Text | Wajib: anime, manga, atau drama |
| synopsis | Text | Opsional |
| image_url | Text | Opsional, harus berupa URL valid |
| image | File | Opsional, JPG/JPEG/PNG/WEBP, maksimal 5 MB |
| release_year | Number | Opsional, antara 1900–2155 |

Jika mengunggah file pada field `image`, aplikasi menyimpan gambar pada penyimpanan publik dan menghasilkan `image_url`.

### Mengubah Media

- Method: `PUT` atau `PATCH`
- Endpoint: `/media/{id}`
- Autentikasi: Creator.

Field yang dikirim mengikuti ketentuan penambahan media. Untuk mengunggah gambar baru, gunakan `multipart/form-data` dan sertakan file pada field `image`.

### Menghapus Media

- Method: `DELETE`
- Endpoint: `/media/{id}`
- Autentikasi: Creator.

Menghapus data media berdasarkan ID.

## 3. Koleksi Pengguna

### Menambahkan Media ke Koleksi

- Method: `POST`
- Endpoint: `/collections`
- Autentikasi: Diperlukan.

Endpoint ini menambahkan media ke koleksi pengguna yang sedang login.

### Menghapus Media dari Koleksi

- Method: `DELETE`
- Endpoint: `/collections/{media}`
- Autentikasi: Diperlukan.

Endpoint ini menghapus media dari koleksi pengguna yang sedang login.

## 4. Hak Akses

| Endpoint | Guest | User | Creator |
|---|---|---|---|
| POST /register | Ya | Ya | Ya |
| POST /login | Ya | Ya | Ya |
| GET /media | Ya | Ya | Ya |
| GET /media/{id} | Ya | Ya | Ya |
| POST /logout | Tidak | Ya | Ya |
| GET /user | Tidak | Ya | Ya |
| POST /collections | Tidak | Ya | Ya |
| DELETE /collections/{media} | Tidak | Ya | Ya |
| POST /media | Tidak | Tidak | Ya |
| PUT /media/{id} | Tidak | Tidak | Ya |
| PATCH /media/{id} | Tidak | Tidak | Ya |
| DELETE /media/{id} | Tidak | Tidak | Ya |

## 5. Kode Status HTTP

| Status | Keterangan |
|---|---|
| 200 | Permintaan berhasil |
| 201 | Data berhasil dibuat |
| 401 | Belum login atau token tidak valid |
| 403 | Tidak memiliki hak akses |
| 404 | Data tidak ditemukan |
| 422 | Validasi data gagal |
| 500 | Kesalahan pada server |

## 6. Catatan Autentikasi

API menggunakan Laravel Sanctum untuk membuat dan memvalidasi Personal Access Token. Token dikirim melalui header `Authorization: Bearer`.

Role pengguna diperiksa melalui middleware `creator` untuk membatasi akses pengelolaan media.
