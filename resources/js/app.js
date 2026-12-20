
import './bootstrap';
import axios from 'axios';

// ========================================
// 1. KONFIGURASI API
// ========================================

const api = axios.create({
    baseURL: `${window.location.origin}/api`,
    headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
});

// ========================================
// 2. SESSION DAN TOKEN
// ========================================

const getToken = () => localStorage.getItem('flipplay_token');

const getUser = () => {
    try {
        return JSON.parse(localStorage.getItem('flipplay_user'));
    } catch {
        return null;
    }
};

const saveSession = (user, token) => {
    localStorage.setItem('flipplay_token', token);
    localStorage.setItem('flipplay_user', JSON.stringify(user));
};

const clearSession = () => {
    localStorage.removeItem('flipplay_token');
    localStorage.removeItem('flipplay_user');
};

api.interceptors.request.use((config) => {
    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// ========================================
// 3. ELEMEN UTAMA DAN HELPER
// ========================================

const app = document.getElementById('app');

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[character]);
}

function showMessage(elementId, message, success = false) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.className = success
        ? 'text-sm text-green-400'
        : 'text-sm text-red-400';
}

function getErrorMessage(error) {
    const errors = error.response?.data?.errors;

    if (errors) {
        return Object.values(errors).flat().join(' ');
    }

    return error.response?.data?.message || 'Terjadi kesalahan.';
}

// ========================================
// 4. HALAMAN LOGIN
// ========================================

function showLogin() {
    app.innerHTML = `
        <main class="flex min-h-screen items-center justify-center px-4 py-10">
            <section class="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
                <h1 class="mb-2 text-center text-3xl font-bold">FlipPlay</h1>

                <p class="mb-8 text-center text-slate-400">
                    Masuk untuk menjelajahi dunia hiburan.
                </p>

                <form id="login-form" class="space-y-4">
                    <div>
                        <label class="mb-2 block text-sm text-slate-300">Email</label>
                        <input
                            type="email"
                            name="email"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="nama@email.com"
                        >
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-slate-300">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="Masukkan password"
                        >
                    </div>

                    <p id="login-error" class="text-sm text-red-400"></p>

                    <button
                        type="submit"
                        class="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-500"
                    >
                        Masuk
                    </button>
                </form>

                <p class="mt-6 text-center text-sm text-slate-400">
                    Belum punya akun?
                    <button id="show-register" class="font-semibold text-indigo-400">
                        Daftar
                    </button>
                </p>
            </section>
        </main>
    `;

    document.getElementById('show-register')
        .addEventListener('click', showRegister);

    document.getElementById('login-form')
        .addEventListener('submit', login);
}

// ========================================
// 5. HALAMAN REGISTER
// ========================================

function showRegister() {
    app.innerHTML = `
        <main class="flex min-h-screen items-center justify-center px-4 py-10">
            <section class="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
                <h1 class="mb-2 text-center text-3xl font-bold">
                    Buat Akun FlipPlay
                </h1>

                <p class="mb-8 text-center text-slate-400">
                    Daftar untuk mulai menjelajahi FlipPlay.
                </p>

                <form id="register-form" class="space-y-4">
                    <div>
                        <label class="mb-2 block text-sm text-slate-300">Nama</label>
                        <input
                            type="text"
                            name="name"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="Nama lengkap"
                        >
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-slate-300">Email</label>
                        <input
                            type="email"
                            name="email"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="nama@email.com"
                        >
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-slate-300">Password</label>
                        <input
                            type="password"
                            name="password"
                            minlength="8"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="Minimal 8 karakter"
                        >
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-slate-300">
                            Konfirmasi Password
                        </label>
                        <input
                            type="password"
                            name="password_confirmation"
                            minlength="8"
                            required
                            class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            placeholder="Ulangi password"
                        >
                    </div>

                    <p id="register-error" class="text-sm text-red-400"></p>

                    <button
                        type="submit"
                        class="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-500"
                    >
                        Daftar
                    </button>
                </form>

                <p class="mt-6 text-center text-sm text-slate-400">
                    Sudah punya akun?
                    <button id="show-login" class="font-semibold text-indigo-400">
                        Masuk
                    </button>
                </p>
            </section>
        </main>
    `;

    document.getElementById('show-login')
        .addEventListener('click', showLogin);

    document.getElementById('register-form')
        .addEventListener('submit', register);
}

// ========================================
// 6. PROSES LOGIN
// ========================================

async function login(event) {
    event.preventDefault();

    const form = event.target;
    const button = form.querySelector('button[type="submit"]');
    const errorElement = document.getElementById('login-error');

    button.disabled = true;
    button.textContent = 'Memproses...';
    errorElement.textContent = '';

    const data = new FormData(form);

    try {
        const response = await api.post('/login', {
            email: data.get('email'),
            password: data.get('password'),
        });

        const { user, token } = response.data.data;

        saveSession(user, token);
        showHome();

    } catch (error) {
        errorElement.textContent =
            error.response?.data?.message ||
            'Login gagal. Periksa email dan password.';

    } finally {
        button.disabled = false;
        button.textContent = 'Masuk';
    }
}

// ========================================
// 7. PROSES REGISTER
// ========================================

async function register(event) {
    event.preventDefault();

    const form = event.target;
    const button = form.querySelector('button[type="submit"]');
    const errorElement = document.getElementById('register-error');

    button.disabled = true;
    button.textContent = 'Mendaftarkan...';
    errorElement.textContent = '';

    const data = new FormData(form);

    try {
        const response = await api.post('/register', {
            name: data.get('name'),
            email: data.get('email'),
            password: data.get('password'),
            password_confirmation: data.get('password_confirmation'),
        });

        const { user, token } = response.data.data;

        saveSession(user, token);
        showHome();

    } catch (error) {
        errorElement.textContent = getErrorMessage(error);

    } finally {
        button.disabled = false;
        button.textContent = 'Daftar';
    }
}

// ========================================
// 8. HOMEPAGE
// ========================================

function showHome() {
    const user = getUser();

    if (!user) {
        showLogin();
        return;
    }

    app.innerHTML = `
        <main class="min-h-screen px-6 py-10">
            <header class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
                <h1 class="text-3xl font-bold">FlipPlay</h1>

                <div class="flex flex-wrap items-center gap-3">
                    ${
                        user.role === 'creator'
                            ? `
                                <button
                                    id="creator-studio-button"
                                    class="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-500"
                                >
                                    Creator Studio
                                </button>
                            `
                            : ''
                    }

                    <button
                        id="logout-button"
                        class="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-500"
                    >
                        Keluar
                    </button>
                </div>
            </header>

            <section class="mx-auto mt-16 max-w-6xl">
                <h2 class="text-3xl font-bold">
                    Selamat datang, ${escapeHTML(user.name)}!
                </h2>

                <p class="mt-3 text-slate-400">
                    Role akun:
                    <span class="font-semibold text-indigo-400">
                        ${escapeHTML(user.role || 'user')}
                    </span>
                </p>

                <div class="mt-12">
                    <h3 class="mb-6 text-2xl font-bold">
                        Daftar Konten FlipPlay
                    </h3>

                    <div
                        id="media-list"
                        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <p class="text-slate-400">Memuat konten...</p>
                    </div>
                </div>
            </section>
        </main>
    `;

    document.getElementById('logout-button')
        .addEventListener('click', logout);

    const creatorButton = document.getElementById('creator-studio-button');

    if (creatorButton) {
        creatorButton.addEventListener('click', showCreatorStudio);
    }

    loadMedia();
}

// ========================================
// 9. MENGAMBIL DATA MEDIA
// ========================================

async function loadMedia() {
    const mediaList = document.getElementById('media-list');

    if (!mediaList) return;

    try {
        const response = await api.get('/media');
        const media = response.data.data;

        if (!media || media.length === 0) {
            mediaList.innerHTML = `
                <p class="text-slate-400">
                    Belum ada konten yang tersedia.
                </p>
            `;
            return;
        }

        mediaList.innerHTML = media.map(item => `
            <article class="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
                ${
                    item.image_url
                        ? `
                            <img
                                src="${escapeHTML(item.image_url)}"
                                alt="${escapeHTML(item.title)}"
                                class="h-56 w-full object-cover"
                            >
                        `
                        : `
                            <div class="flex h-56 items-center justify-center bg-slate-800 text-slate-500">
                                Tidak ada gambar
                            </div>
                        `
                }

                <div class="p-5">
                    <span class="rounded-full bg-indigo-600/20 px-3 py-1 text-sm text-indigo-300">
                        ${escapeHTML(item.type)}
                    </span>

                    <h4 class="mt-4 text-xl font-bold">
                        ${escapeHTML(item.title)}
                    </h4>

                    <p class="mt-2 text-sm text-slate-400">
                        Tahun rilis: ${escapeHTML(item.release_year ?? '-')}
                    </p>

                    <p class="mt-3 text-sm leading-relaxed text-slate-300">
                        ${escapeHTML(item.synopsis || 'Belum ada sinopsis.')}
                    </p>
                </div>
            </article>
        `).join('');

    } catch (error) {
        console.error('Gagal mengambil konten:', error);

        mediaList.innerHTML = `
            <p class="text-red-400">Gagal memuat konten.</p>
        `;
    }
}

// ========================================
// 10. HALAMAN CREATOR STUDIO
// ========================================

async function showCreatorStudio(editId = null) {
    const user = getUser();

    if (!user || user.role !== 'creator') {
        showHome();
        return;
    }

    let editingMedia = null;

    if (editId !== null) {
        try {
            const response = await api.get(`/media/${editId}`);
            editingMedia = response.data.data;

        } catch (error) {
            alert('Gagal mengambil data media.');
            showCreatorStudio();
            return;
        }
    }

    const isEditing = editingMedia !== null;

    app.innerHTML = `
        <main class="min-h-screen px-6 py-10">
            <header class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 class="text-3xl font-bold">Creator Studio</h1>
                    <p class="mt-2 text-slate-400">
                        Kelola konten FlipPlay.
                    </p>
                </div>

                <button
                    id="back-home-button"
                    class="rounded-lg bg-slate-700 px-5 py-2 font-semibold text-white hover:bg-slate-600"
                >
                    Kembali ke Home
                </button>
            </header>

            <section class="mx-auto mt-10 max-w-6xl">
                <div class="rounded-xl border border-slate-700 bg-slate-900 p-6 md:p-8">
                    <h2 class="mb-6 text-2xl font-bold">
                        ${isEditing ? 'Edit Konten' : 'Tambah Konten Baru'}
                    </h2>

                    <form id="media-form" class="grid gap-5 md:grid-cols-2">
                        <div class="md:col-span-2">
                            <label class="mb-2 block text-sm text-slate-300">
                                Judul Konten
                            </label>

                            <input
                                type="text"
                                name="title"
                                required
                                maxlength="255"
                                value="${escapeHTML(editingMedia?.title || '')}"
                                class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                                placeholder="Contoh: Demon Slayer"
                            >
                        </div>

                        <div>
                            <label class="mb-2 block text-sm text-slate-300">
                                Jenis Konten
                            </label>

                            <select
                                name="type"
                                required
                                class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            >
                                <option value="anime" ${editingMedia?.type === 'anime' ? 'selected' : ''}>Anime</option>
                                <option value="manga" ${editingMedia?.type === 'manga' ? 'selected' : ''}>Manga</option>
                                <option value="drama" ${editingMedia?.type === 'drama' ? 'selected' : ''}>Drama</option>
                            </select>
                        </div>

                        <div>
                            <label class="mb-2 block text-sm text-slate-300">
                                Tahun Rilis
                            </label>

                            <input
                                type="number"
                                name="release_year"
                                min="1900"
                                max="2155"
                                value="${escapeHTML(editingMedia?.release_year || '')}"
                                class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                                placeholder="2026"
                            >
                        </div>

                        <div class="md:col-span-2">
                            <label class="mb-2 block text-sm text-slate-300">
                                Sinopsis
                            </label>

                            <textarea
                                name="synopsis"
                                rows="4"
                                class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                                placeholder="Tuliskan sinopsis konten..."
                            >${escapeHTML(editingMedia?.synopsis || '')}</textarea>
                        </div>

                        <div class="md:col-span-2">
                            <label class="mb-2 block text-sm text-slate-300">
                                Gambar Cover
                            </label>

                            <input
                                type="file"
                                id="cover-input"
                                name="image"
                                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                class="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
                            >

                            <p class="mt-2 text-xs text-slate-400">
                                Format JPG, JPEG, PNG, WEBP. Maksimal 5 MB.
                                ${isEditing ? 'Kosongkan jika tidak ingin mengganti cover.' : ''}
                            </p>

                            <div id="cover-preview" class="mt-4">
                                ${
                                    editingMedia?.image_url
                                        ? `
                                            <img
                                                src="${escapeHTML(editingMedia.image_url)}"
                                                alt="Cover"
                                                class="h-48 w-36 rounded-lg object-cover"
                                            >
                                        `
                                        : ''
                                }
                            </div>
                        </div>

                        <div class="md:col-span-2">
                            <p id="media-error" class="mb-4 text-sm text-red-400"></p>

                            <button
                                type="submit"
                                id="save-media-button"
                                class="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500"
                            >
                                ${isEditing ? 'Simpan Perubahan' : 'Tambah Konten'}
                            </button>

                            ${
                                isEditing
                                    ? `
                                        <button
                                            type="button"
                                            id="cancel-edit-button"
                                            class="ml-2 rounded-lg bg-slate-700 px-6 py-3 font-semibold text-white hover:bg-slate-600"
                                        >
                                            Batal
                                        </button>
                                    `
                                    : ''
                            }
                        </div>
                    </form>
                </div>

                <div class="mt-12">
                    <h2 class="mb-6 text-2xl font-bold">
                        Kelola Konten
                    </h2>

                    <div
                        id="creator-media-list"
                        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <p class="text-slate-400">Memuat konten...</p>
                    </div>
                </div>
            </section>
        </main>
    `;

    document.getElementById('back-home-button')
        .addEventListener('click', showHome);

    document.getElementById('media-form')
        .addEventListener('submit', saveMedia);

    const coverInput = document.getElementById('cover-input');

    coverInput.addEventListener('change', previewCover);

    if (isEditing) {
        document.getElementById('cancel-edit-button')
            .addEventListener('click', () => showCreatorStudio());
    }

    loadCreatorMedia();
}

// ========================================
// 11. PREVIEW GAMBAR COVER
// ========================================

function previewCover(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('cover-preview');

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        preview.innerHTML = '';
        showMessage('media-error', 'File harus berupa gambar.');
        event.target.value = '';
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        preview.innerHTML = '';
        showMessage('media-error', 'Ukuran gambar maksimal 5 MB.');
        event.target.value = '';
        return;
    }

    document.getElementById('media-error').textContent = '';

    const imageUrl = URL.createObjectURL(file);

    preview.innerHTML = `
        <img
            src="${imageUrl}"
            alt="Preview cover"
            class="h-48 w-36 rounded-lg object-cover"
        >
    `;
}

// ========================================
// 12. TAMBAH DAN EDIT MEDIA
// ========================================

async function saveMedia(event) {
    event.preventDefault();

    const form = event.target;
    const button = document.getElementById('save-media-button');
    const errorElement = document.getElementById('media-error');

    button.disabled = true;
    button.textContent = 'Menyimpan...';
    errorElement.textContent = '';

    const formData = new FormData(form);

    // Hapus nilai kosong agar validasi nullable Laravel bekerja.
    if (!formData.get('release_year')) {
        formData.delete('release_year');
    }

    if (!formData.get('synopsis')) {
        formData.delete('synopsis');
    }

    const editingId = form.dataset.editId;

    try {
        if (editingId) {
            // Laravel menerima method spoofing untuk multipart form.
            formData.append('_method', 'PUT');

            await api.post(`/media/${editingId}`, formData);

            alert('Konten berhasil diperbarui.');

        } else {
            await api.post('/media', formData);

            alert('Konten berhasil ditambahkan.');
        }

        showCreatorStudio();

    } catch (error) {
        errorElement.textContent = getErrorMessage(error);

    } finally {
        button.disabled = false;
        button.textContent = editingId
            ? 'Simpan Perubahan'
            : 'Tambah Konten';
    }
}

// ========================================
// 13. DAFTAR MEDIA DI CREATOR STUDIO
// ========================================

async function loadCreatorMedia() {
    const list = document.getElementById('creator-media-list');

    if (!list) return;

    try {
        const response = await api.get('/media');
        const media = response.data.data;

        if (!media || media.length === 0) {
            list.innerHTML = `
                <p class="text-slate-400">
                    Belum ada konten. Silakan tambahkan konten baru.
                </p>
            `;
            return;
        }

        list.innerHTML = media.map(item => `
            <article class="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
                ${
                    item.image_url
                        ? `
                            <img
                                src="${escapeHTML(item.image_url)}"
                                alt="${escapeHTML(item.title)}"
                                class="h-48 w-full object-cover"
                            >
                        `
                        : `
                            <div class="flex h-48 items-center justify-center bg-slate-800 text-slate-500">
                                Tidak ada gambar
                            </div>
                        `
                }

                <div class="p-5">
                    <span class="text-sm text-indigo-400">
                        ${escapeHTML(item.type)}
                    </span>

                    <h3 class="mt-2 text-xl font-bold">
                        ${escapeHTML(item.title)}
                    </h3>

                    <p class="mt-2 text-sm text-slate-400">
                        Tahun: ${escapeHTML(item.release_year ?? '-')}
                    </p>

                    <div class="mt-5 flex gap-2">
                        <button
                            data-edit-id="${item.id}"
                            class="flex-1 rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-white hover:bg-amber-500"
                        >
                            Edit
                        </button>

                        <button
                            data-delete-id="${item.id}"
                            class="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500"
                        >
                            Hapus
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        list.querySelectorAll('[data-edit-id]').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.dataset.editId;
                showCreatorStudio(id);
            });
        });

        list.querySelectorAll('[data-delete-id]').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.dataset.deleteId;
                deleteMedia(id);
            });
        });

    } catch (error) {
        console.error('Gagal mengambil daftar media:', error);

        list.innerHTML = `
            <p class="text-red-400">
                Gagal memuat daftar konten.
            </p>
        `;
    }
}

// ========================================
// 14. HAPUS MEDIA
// ========================================

async function deleteMedia(id) {
    const confirmed = confirm(
        'Apakah kamu yakin ingin menghapus konten ini?'
    );

    if (!confirmed) return;

    try {
        await api.delete(`/media/${id}`);

        alert('Konten berhasil dihapus.');

        showCreatorStudio();

    } catch (error) {
        alert(getErrorMessage(error));
    }
}

// ========================================
// 15. LOGOUT
// ========================================

async function logout() {
    try {
        if (getToken()) {
            await api.post('/logout');
        }

    } catch (error) {
        console.error('Logout API gagal:', error);

    } finally {
        clearSession();
        showLogin();
    }
}

// ========================================
// 16. MEMERIKSA SESSION
// ========================================

async function initializeApp() {
    if (!getToken()) {
        showLogin();
        return;
    }

    try {
        const response = await api.get('/user');

        saveSession(response.data, getToken());

        showHome();

    } catch (error) {
        clearSession();
        showLogin();
    }
}

// ========================================
// 17. MENJALANKAN APLIKASI
// ========================================

initializeApp();
