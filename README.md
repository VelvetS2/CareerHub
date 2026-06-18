# CareerHub

Aplikasi portal lowongan kerja yang dibangun dengan **Laravel 13**, **React 19**, dan **Inertia.js**. Menyediakan platform bagi perusahaan untuk memposting lowongan kerja dan bagi pelamar untuk menemukan serta melamar posisi yang sesuai.

## Tech Stack

| Layer       | Teknologi                                                    |
|-------------|--------------------------------------------------------------|
| Backend     | Laravel 13 (PHP 8.3)                                         |
| Frontend    | React 19 + Inertia.js + TypeScript                          |
| Styling     | Tailwind CSS 4 + Radix UI + shadcn/ui style                 |
| Database    | MySQL (default) — juga mendukung SQLite untuk development    |
| Auth        | Laravel Fortify + Two-Factor Authentication                  |
| Testing     | Pest PHP (PHP) + React Testing Library (JS)                  |
| Linting     | Pint (PHP) + ESLint + Prettier (JS/TS)                      |

## Prerequisites

- **PHP** 8.3+
- **Composer** 2.x
- **Node.js** 20+ dan **npm** / **pnpm** / **yarn**
- **MySQL** 8.0+ (atau gunakan SQLite bawaan)

## Installation

### 1. Clone & Install Dependencies

```bash
# Install PHP dependencies
composer install

# Install Node.js dependencies
npm install
# atau: pnpm install / yarn install
```

### 2. Environment Setup

```bash
# Salin file environment
cp .env.example .env

# Generate application key
php artisan key:generate
```

### 3. Database Setup

**Opsi A — MySQL (Production)**

Buat database `careerhub` di MySQL, lalu sesuaikan konfigurasi di `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=careerhub
DB_USERNAME=root
DB_PASSWORD=
```

**Opsi B — SQLite (Development)**

Ubah koneksi di `.env`:

```env
DB_CONNECTION=sqlite
```

Lalu buat file database kosong:

```bash
touch database/database.sqlite
```

### 4. Jalankan Migrasi & Seeder

```bash
php artisan migrate
php artisan db:seed
```

### 5. Build Asset

```bash
npm run build
```

## Development

### Menjalankan Development Server

```bash
# Jalankan semua service sekaligus (PHP server + queue worker + Vite)
composer run dev
```

Atau secara terpisah:

```bash
# Terminal 1 — PHP server
php artisan serve

# Terminal 2 — Queue worker
php artisan queue:listen --tries=1

# Terminal 3 — Vite dev server
npm run dev
```

Aplikasi akan tersedia di `http://localhost:8000`.

## Scripts Available

### npm / pnpm

| Command            | Deskripsi                        |
|--------------------|----------------------------------|
| `npm run dev`      | Start Vite dev server            |
| `npm run build`    | Build untuk production           |
| `npm run lint`     | Lint dan fix ESLint             |
| `npm run format`   | Format kode dengan Prettier     |
| `npm run types:check` | Type check TypeScript         |

### Composer

| Command             | Deskripsi                          |
|---------------------|------------------------------------|
| `composer run dev`  | Dev server (server + queue + vite)|
| `composer test`    | Run lint, type check, dan tests   |
| `composer run ci:check` | CI check (lint + format + types) |
| `php artisan`       | Semua perintah Artisan Laravel     |

## Project Structure

```
careerhub/
├── app/
│   ├── Http/
│   │   ├── Controllers/       # HTTP Controllers
│   │   ├── Middleware/        # Middleware (auth, verified, dll)
│   │   └── Requests/          # Form Request validation
│   ├── Models/                # Eloquent Models
│   ├── Providers/            # Service Providers
│   └── Console/               # Artisan Commands
├── bootstrap/                 # Bootstrap files
├── config/                    # Laravel config
├── database/
│   ├── factories/             # Model factories
│   ├── migrations/            # Database migrations
│   └── seeders/               # Database seeders
├── resources/
│   └── js/
│       ├── app.tsx            # Inertia root component
│       ├── components/        # React components
│       │   └── ui/            # UI primitives (shadcn-style)
│       ├── hooks/             # Custom React hooks
│       ├── layouts/           # Page layouts
│       ├── pages/             # Inertia pages
│       │   ├── auth/          # Authentication pages
│       │   └── settings/      # User settings pages
│       ├── routes/            # Typed route definitions
│       └── types/             # TypeScript type definitions
├── routes/
│   ├── web.php                # Web routes
│   └── settings.php           # Settings routes
├── tests/
│   ├── Feature/               # Feature tests
│   └── Unit/                  # Unit tests
├── .env                       # Environment variables
├── composer.json              # PHP dependencies
└── package.json              # Node.js dependencies
```

## Fitur

- **Autentikasi** — Login, registrasi, lupa password, reset password, logout
- **Two-Factor Authentication** — Dukungan 2FA via Laravel Fortify
- **Dashboard** — Halaman utama setelah login
- **Pengaturan Akun** — Manajemen profil dan keamanan
- **Manajemen Lowongan** — CRUD lowongan kerja (extensible)
- **Dark Mode** — Dukungan tema gelap
- **Responsive Design** — Mobile-first dengan Tailwind CSS

## Testing

```bash
# Run semua test (PHP)
php artisan test

# Run dengan coverage
php artisan test --coverage

# Run JS/TS type check
npm run types:check
```

## API & Routes

Rute utama dapat dilihat dengan:

```bash
php artisan route:list
```

## Deployment

### Production Build

```bash
npm run build
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Environment Production

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://careerhub.example.com
```

### Queue Worker (Production)

```bash
php artisan queue:work
```

## Lisensi

Proyek ini adalah open-source software yang dilisensikan di bawah [MIT license](LICENSE).
