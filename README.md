# SIPINLAB – Sistem Informasi Peminjaman Laboratorium

SIPINLAB merupakan aplikasi berbasis web yang digunakan untuk membantu pengelolaan inventaris alat laboratorium serta proses peminjaman dan pengembalian alat. Aplikasi ini dikembangkan dengan teknologi Vue.js sebagai frontend dan Laravel sebagai backend API.

## Fitur Utama

- **Dashboard:** Menampilkan ringkasan informasi pengelolaan laboratorium.
- **Manajemen Alat:** Mengelola data alat laboratorium, termasuk penambahan, pengubahan, penghapusan, dan detail alat.
- **Manajemen Kategori:** Mengelola kategori alat laboratorium.
- **Peminjaman Alat:** Mencatat dan mengelola transaksi peminjaman alat.
- **Pengembalian Alat:** Mengelola proses pengembalian alat.
- **Riwayat Peminjaman:** Menampilkan riwayat transaksi peminjaman.
- **Bukti Peminjaman:** Menampilkan dan mencetak bukti transaksi peminjaman.
- **Ekspor Data:** Menyediakan fitur ekspor data ke format CSV.
- **Progressive Web App (PWA):** Mendukung instalasi aplikasi serta caching untuk membantu akses ketika koneksi tidak tersedia.

## Teknologi yang Digunakan

### Frontend
- Vue.js 3
- Vite
- JavaScript
- Progressive Web App (PWA)
- Workbox
- ESLint

### Backend
- Laravel
- REST API
- MySQL

## Persyaratan Sistem

Pastikan perangkat telah memiliki:
- Node.js dan npm
- PHP
- Composer
- Database MySQL
- Git

## Instalasi dan Menjalankan Project

### 1. Clone Repository

```bash
git clone <URL_REPOSITORY>
cd sipinlab-web
```

### 2. Instal Dependensi

```bash
npm install
```

### 3. Konfigurasi Environment

Buat file `.env` di direktori utama frontend dan tambahkan konfigurasi URL backend API:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Sesuaikan URL tersebut dengan alamat backend yang digunakan.

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi dapat diakses melalui alamat lokal yang ditampilkan oleh Vite di terminal.

### 5. Build untuk Production

```bash
npm run build
```

Hasil build production akan tersimpan di dalam folder `dist`.

### 6. Menjalankan Lint

```bash
npm run lint
```

## Deployment

Frontend SIPINLAB disiapkan untuk deployment menggunakan Vercel dengan konfigurasi Vite.

Konfigurasi `vercel.json` digunakan untuk mengarahkan permintaan halaman ke `index.html`, sehingga routing Vue tetap dapat berjalan ketika halaman diakses secara langsung atau di-refresh.

Backend direncanakan menggunakan Laravel API yang di-deploy melalui Render dan terhubung dengan database MySQL-compatible TiDB Cloud.

**Status deployment:** Deployment backend ke Render belum terlaksana karena keterbatasan metode pembayaran layanan. Oleh karena itu, integrasi frontend dan backend secara online belum dapat diverifikasi.

## Versi Aplikasi

**v1.0.0**

## Pengembang

Project SIPINLAB dikembangkan sebagai bagian dari tugas akhir praktikum Pemrograman Front-end.