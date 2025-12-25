# Cat Hotel CMS

Proyek ini adalah sistem Manajemen Konten (CMS) untuk Landing Page Cat Hotel, yang terdiri dari frontend berbasis React dan backend berbasis PHP Native.

## Struktur Proyek

Proyek ini dibagi menjadi dua bagian utama:

- **Frontend**: Dibangun menggunakan React + Vite + Tailwind CSS.
- **PHP Backend**: Backend API menggunakan PHP Native untuk kemudahan deployment di hosting bersama (shared hosting).

## Fitur Utama

- Landing Page responsif untuk Cat Hotel.
- Manajemen konten (CMS) melalui backend PHP.
- Integrasi API antara Frontend dan Backend.
- Sistem Autentikasi Admin.
- Manajemen Booking, Galeri, Fasilitas, dan Testimoni.

## Cara Instalasi

### 1. Backend (PHP)

Pindah ke direktori `php-backend`:
```bash
cd php-backend
composer install
```

Konfigurasi Database:
1. Buat database MySQL.
2. Import file SQL dari `php-backend/database/schema.sql`.
3. Copy `.env.example` ke `.env` dan sesuaikan kredensial database Anda.

Menjalankan server lokal:
```bash
php -S localhost:8000 -t public public/router.php
```

### 2. Frontend (React)

Pindah ke direktori `frontend`:
```bash
cd frontend
npm install
```

Menjalankan frontend:
```bash
npm run dev
```

## Deployment

### Backend
1. Unggah isi folder `php-backend` ke server.
2. Arahkan Document Root ke folder `public`.
3. Pastikan file `.htaccess` di folder `public` sudah terunggah.

### Frontend
1. Jalankan `npm run build` di folder `frontend`.
2. Unggah isi folder `dist` ke folder publik di server Anda.

---
Dibuat dengan ❤️ oleh [hasanarofid](https://github.com/hasanarofid)

