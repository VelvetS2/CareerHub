<?php

namespace Database\Seeders;

use App\Models\JobListing;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // User
        $admin = User::factory()->admin()->create([
            'name' => 'Admin CareerHub',
            'email' => 'admin@careerhub.com',
        ]);

        $mahasiswa = User::factory()->mahasiswa()->create([
            'name' => 'Rina Maharani',
            'email' => 'mahasiswa@careerhub.com',
        ]);

        // Job Listings
        $jobs = [
            [
                'title' => 'Backend Developer',
                'company_name' => 'PT Teknologi Indonesia Maju',
                'location' => 'Bandung, Jawa Barat',
                'type' => 'penuh_waktu',
                'mode' => 'ditempat',
                'salary' => 8500000,
                'deadline' => now()->addDays(14),
                'description' => 'Mengembangkan dan memelihara API backend menggunakan Laravel dan Node.js. Bertanggung jawab atas desain database, optimasi query, dan keamanan aplikasi. Requires collaboration dengan tim frontend dan mobile.',
            ],
            [
                'title' => 'Frontend Developer',
                'company_name' => 'CV Digital Kreatif Indonesia',
                'location' => 'Jakarta, DKI Jakarta',
                'type' => 'penuh_waktu',
                'mode' => 'hybrid',
                'salary' => 9000000,
                'deadline' => now()->addDays(10),
                'description' => 'Membangun antarmuka pengguna yang responsif dan interaktif menggunakan React.js dan Tailwind CSS. Membuat komponen UI yang reusable dan melakukan testing lintas browser.',
            ],
            [
                'title' => 'UI/UX Designer',
                'company_name' => 'Studio Desain Visual Bersama',
                'location' => 'Yogyakarta, DI Yogyakarta',
                'type' => 'magang',
                'mode' => 'ditempat',
                'salary' => 2500000,
                'deadline' => now()->addDays(21),
                'description' => 'Membantu tim design dalam membuat wireframe, mockup, dan prototipe interaktif menggunakan Figma. Melakukan riset pengguna sederhana dan menganalisis feedback untuk perbaikan desain.',
            ],
            [
                'title' => 'Staff Admin Kreatif',
                'company_name' => 'PT Media Promosi Nusantara',
                'location' => 'Surabaya, Jawa Timur',
                'type' => 'kontrak',
                'mode' => 'ditempat',
                'salary' => 5500000,
                'deadline' => now()->addDays(7),
                'description' => 'Mengelola konten media sosial perusahaan, menyusun laporan harian, dan membantu proses administrasi perkantoran. Posisi kontrak 6 bulan dengan kemungkinan diperpanjang.',
            ],
            [
                'title' => 'Digital Marketing Specialist',
                'company_name' => 'Toko Online Sehat Bersama',
                'location' => 'Semarang, Jawa Tengah',
                'type' => 'paruh_waktu',
                'mode' => 'jarak_jauh',
                'salary' => 4000000,
                'deadline' => now()->addDays(30),
                'description' => 'Mengelola kampanye iklan di Google Ads dan Meta Ads, menganalisis traffic website menggunakan Google Analytics, serta merancang strategi konten untuk media sosial.',
            ],
            [
                'title' => 'Mobile App Developer',
                'company_name' => 'PT Aplikasi Cerdas Bangsa',
                'location' => 'Tangerang, Banten',
                'type' => 'penuh_waktu',
                'mode' => 'ditempat',
                'salary' => 10000000,
                'deadline' => now()->addDays(18),
                'description' => 'Mengembangkan aplikasi mobile menggunakan Flutter atau React Native untuk platform Android dan iOS. Berkolaborasi dengan desainer dan backend developer untuk menghasilkan aplikasi yang berkualitas tinggi.',
            ],
            [
                'title' => 'Data Analyst',
                'company_name' => 'PT Data Insights Indonesia',
                'location' => 'Jakarta, DKI Jakarta',
                'type' => 'penuh_waktu',
                'mode' => 'hybrid',
                'salary' => 11000000,
                'deadline' => now()->addDays(25),
                'description' => 'Mengumpulkan, membersihkan, dan menganalisis data dari berbagai sumber menggunakan Python dan SQL. Membuat visualisasi data menggunakan Tableau atau Power BI untuk mendukung pengambilan keputusan bisnis.',
            ],
            [
                'title' => 'Quality Assurance Intern',
                'company_name' => 'CV Bug Free Software House',
                'location' => 'Malang, Jawa Timur',
                'type' => 'magang',
                'mode' => 'ditempat',
                'salary' => 2000000,
                'deadline' => now()->addDays(35),
                'description' => 'Membantu tim QA dalam membuat test case, menjalankan pengujian manual pada aplikasi web dan mobile, serta mendokumentasikan bug yang ditemukan. Minimum magang 3 bulan.',
            ],
            [
                'title' => 'Content Writer',
                'company_name' => 'PT Kreativitas Kata Digital',
                'location' => 'Depok, Jawa Barat',
                'type' => 'paruh_waktu',
                'mode' => 'jarak_jauh',
                'salary' => 3500000,
                'deadline' => now()->addDays(12),
                'description' => 'Menulis artikel blog, deskripsi produk, dan konten marketing untuk website perusahaan. Melakukan riset kata kunci SEO dan mengoptimalkan konten untuk meningkatkan ranking pencarian Google.',
            ],
            [
                'title' => 'Project Manager',
                'company_name' => 'PT Konstruksi Teknologi Indonesia',
                'location' => 'Bogor, Jawa Barat',
                'type' => 'penuh_waktu',
                'mode' => 'ditempat',
                'salary' => 14000000,
                'deadline' => now()->addDays(5),
                'description' => 'Mengelola timeline dan anggaran proyek pengembangan perangkat lunak, mengkoordinasikan tim lintas fungsi, serta memastikan deliverables sesuai standar kualitas dan deadline yang ditetapkan.',
            ],
            [
                'title' => 'DevOps Engineer',
                'company_name' => 'PT Cloud Infrastructure Solutions',
                'location' => 'Jakarta, DKI Jakarta',
                'type' => 'penuh_waktu',
                'mode' => 'ditempat',
                'salary' => 13000000,
                'deadline' => now()->addDays(20),
                'description' => 'Mengelola infrastruktur cloud menggunakan AWS dan Docker, menyusun CI/CD pipeline, serta melakukan monitoring dan troubleshooting produksi. Pastikan uptime dan keamanan sistem tetap terjaga.',
            ],
            [
                'title' => 'Staff Keuangan & Akuntansi',
                'company_name' => 'PT Laporan Keuangan Terpercaya',
                'location' => 'Bekasi, Jawa Barat',
                'type' => 'penuh_waktu',
                'mode' => 'ditempat',
                'salary' => 6000000,
                'deadline' => now()->addDays(8),
                'description' => 'Membantu proses pencatatan transaksi keuangan, penyusunan laporan keuangan bulanan, dan verifikasi dokumen akuntansi. Posisi ini cocok untuk fresh graduate jurusan Akuntansi.',
            ],
        ];

        foreach ($jobs as $job) {
            JobListing::create([
                'title' => $job['title'],
                'company_name' => $job['company_name'],
                'company_logo' => null,
                'location' => $job['location'],
                'type' => $job['type'],
                'mode' => $job['mode'],
                'status' => 'aktif',
                'deadline' => $job['deadline'],
                'salary' => $job['salary'],
                'description' => $job['description'],
                'created_by' => $admin->id,
            ]);
        }
    }
}
