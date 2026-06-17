# Kebutuhan Sistem — CareerHub
**Sistem Informasi Lowongan Kerja dan Magang untuk Mahasiswa Berbasis Web**
Universitas Lampung, 2026

---

## 1. Latar Belakang

Mahasiswa sering mengalami kesulitan dalam memperoleh informasi lowongan kerja, magang, maupun pekerjaan paruh waktu karena informasi tersebar di berbagai platform seperti LinkedIn, Jobstreet, Instagram, Telegram, dan WhatsApp. CareerHub hadir untuk memusatkan informasi tersebut agar mudah diakses dan terorganisir.

---

## 2. Pengguna Sistem

Sistem CareerHub digunakan oleh dua kelompok pengguna. Pertama adalah mahasiswa, yaitu pengguna yang mencari informasi lowongan kerja dan magang. Kedua adalah admin, yaitu pengelola konten lowongan di dalam sistem.

---

## 3. User Story

### Mahasiswa
- Sebagai mahasiswa, saya ingin login agar dapat mengakses sistem.
- Sebagai mahasiswa, saya ingin melihat daftar lowongan agar mengetahui peluang yang tersedia.
- Sebagai mahasiswa, saya ingin mencari lowongan berdasarkan kata kunci agar pencarian lebih cepat dan relevan.
- Sebagai mahasiswa, saya ingin melihat detail lowongan agar mendapatkan informasi lengkap.

### Admin
- Sebagai admin, saya ingin login agar dapat mengakses sistem.
- Sebagai admin, saya ingin menambahkan lowongan agar informasi dapat dipublikasikan.
- Sebagai admin, saya ingin mengubah informasi lowongan agar tetap akurat.
- Sebagai admin, saya ingin menghapus lowongan yang sudah tidak aktif.

---

## 4. Product Backlog

### Metode Prioritas: MoSCoW

Untuk menentukan tingkat kepentingan setiap item backlog digunakan metode MoSCoW. Must Have (M) adalah fitur yang wajib ada karena sangat penting untuk jalannya sistem. Should Have (S) adalah fitur yang sebaiknya ada tetapi tidak kritis. Could Have (C) adalah fitur yang bisa ada jika waktu dan sumber daya memungkinkan. Won't Have (W) adalah fitur yang tidak dimasukkan pada versi ini.

### Skala Story Point

Estimasi tingkat kesulitan menggunakan skala story point sebagai berikut. Nilai 1 poin untuk tugas yang bersifat ringan dan mudah. Nilai 3 poin untuk tugas dengan kompleksitas sedang. Nilai 5 poin untuk tugas yang membutuhkan usaha besar dan tingkat kerumitan tinggi.

### Daftar Item Backlog

1. Login ke sistem — berlaku untuk Mahasiswa dan Admin — Prioritas: M — Story Point: 3
2. Melihat daftar lowongan — Mahasiswa — Prioritas: M — Story Point: 3
3. Menambah lowongan — Admin — Prioritas: M — Story Point: 3
4. Mengubah informasi lowongan — Admin — Prioritas: M — Story Point: 3
5. Menghapus lowongan — Admin — Prioritas: M — Story Point: 1
6. Mencari lowongan berdasarkan kata kunci — Mahasiswa — Prioritas: S — Story Point: 3
7. Melihat detail lowongan — Mahasiswa — Prioritas: S — Story Point: 1

---

## 5. Fitur Sistem

### 5.1 Fitur Login
Pengguna memasukkan email dan password untuk mengakses sistem. Fitur ini berlaku untuk aktor mahasiswa maupun admin.

### 5.2 Dashboard Lowongan
Menampilkan daftar lowongan kerja dan magang yang tersedia bagi mahasiswa yang telah login.

### 5.3 Tambah Lowongan
Admin dapat menambahkan informasi lowongan baru ke dalam sistem melalui form input yang tersedia.

### 5.4 Edit Lowongan
Admin dapat memperbarui informasi lowongan yang telah dibuat agar data selalu akurat dan terkini.

### 5.5 Hapus Lowongan
Admin dapat menghapus informasi lowongan yang sudah tidak berlaku atau telah berakhir masa pendaftarannya.

### 5.6 Search Lowongan
Mahasiswa dapat mencari lowongan berdasarkan kata kunci tertentu untuk memudahkan proses pencarian yang relevan.

### 5.7 Detail Lowongan
Menampilkan informasi lengkap mengenai lowongan yang dipilih oleh mahasiswa.

---

## 6. Hasil Pengujian (Testing)

Seluruh fitur sistem telah diuji dan menghasilkan status berhasil. Login dengan akun valid berhasil. Dashboard menampilkan daftar lowongan berhasil. Tambah lowongan dengan data baru berhasil. Edit lowongan untuk mengubah data berhasil. Hapus lowongan untuk menghapus data berhasil. Search lowongan untuk mencari data berhasil. Detail lowongan untuk menampilkan informasi lengkap berhasil.

---

*Dokumen ini diekstrak dari Laporan Akhir Project CareerHub — Agile Software Development, Program Studi Teknik Informatika, Universitas Lampung 2026.*