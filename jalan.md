# Cara Menjalankan CareerHub

Panduan ini menjelaskan langkah-langkah untuk menjalankan proyek CareerHub secara lokal.

---

## Prasyarat

- **PHP** 8.3 atau lebih baru
- **Composer** 2.x
- **Node.js** 18 atau lebih baru
- **npm** atau **pnpm**
- **Git**

---

## 1. Clone & Install Dependencies

```bash
git clone <repo-url>
cd CareerHub
```

Install semua dependency PHP dan Node.js:

```bash
composer install
npm install
```

---

## 2. Setup Environment File

Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

> Jika file `.env` sudah ada, langkah ini bisa dilewati.

---

## 3. Generate App Key

```bash
php artisan key:generate
```

---

## 4. Setup Database

### SQLite (default / recommended untuk development)

Jalankan migrate dan seed sekaligus:

```bash
php artisan migrate:fresh --seed
```

Ini akan:
- Membuat semua tabel database
- Membuat user admin dan mahasiswa dummy
- Mengisi 10 data lowongan contoh

### Akun Default

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@careerhub.com | password |
| Mahasiswa | mahasiswa@careerhub.com | password |

---

## 5. Build Assets Frontend

```bash
npm run build
```

Atau untuk development dengan hot reload:

```bash
npm run dev
```

---

## 6. Jalankan Server

Pilih salah satu metode:

### Cara A — Satu Perintah (Recommended)

Jalankan semua service sekaligus (Laravel server + Vite + Queue):

```bash
composer run dev
```

### Cara B — Manual

Jalankan di terminal terpisah:

```bash
# Terminal 1 — Laravel server
php artisan serve

# Terminal 2 — Vite dev server (jika belum menggunakan cara A)
npm run dev
```

---

## 7. Akses Website

Buka browser dan kunjungi:

```
http://localhost:8000
```

### Alur Login

- **Admin**: login dengan `admin@careerhub.com` / `password`
- **Mahasiswa**: login dengan `mahasiswa@careerhub.com` / `password`

---

## Catatan Penting

- Pastikan port **8000** (PHP) dan **5173** (Vite) belum digunakan aplikasi lain.
- Jika terjadi error, coba:
  ```bash
  php artisan config:clear
  php artisan cache:clear
  composer dump-autoload
  ```
- Jangan pernah commit file `.env` ke repository.
