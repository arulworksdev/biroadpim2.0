# Product Requirements Document (PRD)
**Nama Produk:** Portal Cerdas Biro Administrasi Pimpinan (Adpim) Provinsi Sulawesi Tengah  
**Platform:** Web Application (Responsive/Mobile-First)  
**Dokumen Versi:** 1.0  
**Status:** Draf / Perencanaan  

---

## 1. Pendahuluan

### 1.1 Latar Belakang
Biro Administrasi Pimpinan (Adpim) berfungsi sebagai etalase kegiatan dan kebijakan Gubernur, Wakil Gubernur, dan Sekretaris Daerah. Dibutuhkan sebuah platform digital yang tidak sekadar menjadi papan pengumuman birokrasi, melainkan pusat komunikasi strategis yang interaktif, informatif, dan transparan bagi masyarakat dan jurnalis.

### 1.2 Tujuan Produk
Membangun *landing page* dan sistem manajemen konten (CMS) yang berdesain modern, elegan, dan minimalis. Portal ini dirancang untuk mendistribusikan informasi pimpinan secara instan (termasuk paket rilis media), menyediakan akses transparansi dokumen publik (PPID), dan memudahkan tata kelola konten oleh staf internal pemerintah.

### 1.3 Target Pengguna
1.  **Masyarakat Umum (Citizen):** Mencari informasi jadwal, kinerja, dan kebijakan pimpinan daerah.
2.  **Jurnalis/Media:** Membutuhkan rilis pers resmi, kutipan, dan dokumentasi foto/video resolusi tinggi.
3.  **Aparatur Sipil Negara (ASN):** Menjadikan portal sebagai referensi informasi agenda resmi Pemprov.
4.  **Admin Internal (Staf Biro Adpim):** Mengelola jadwal, memublikasikan berita, dan merespons permohonan informasi publik.

---

## 2. Prinsip Desain & Identitas Visual

*   **Modern & Minimalist:** Pendekatan *Visual-First*, memaksimalkan *whitespace* (ruang kosong), meminimalisir garis pembatas (borderless/card-based design), dan menggunakan tipografi *sans-serif* (seperti Inter atau Plus Jakarta Sans).
*   **Elegansi Birokrasi:** Palet warna utama bersih (Putih, Abu-abu terang) dengan aksen warna wibawa (Dark Navy/Charcoal). 
*   **Identitas Lokal Terintegrasi:** Sentuhan *micro-interactions* (animasi halus) dan latar belakang *watermark* tipis bernuansa lokal (misal: motif tenun Donggala atau batik Bomba) yang diaplikasikan secara sublim, tidak mencolok.

---

## 3. Spesifikasi Teknologi (Tech Stack)

Arsitektur aplikasi akan dipisahkan antara sisi klien (Frontend) dan sisi peladen (Backend) menggunakan lingkungan berbasis TypeScript untuk memastikan keamanan pengetikan data (*type-safety*) yang ketat secara menyeluruh (End-to-End).

| Komponen | Teknologi Utama | Keterangan |
| :--- | :--- | :--- |
| **Bahasa Pemrograman** | TypeScript | Standarisasi *typing* dari *frontend* ke *backend*. |
| **Frontend Web** | React.js + Vite | Proses *build* super cepat, *rendering* interaktif, dan optimalisasi *lazy loading*. |
| **Styling UI** | Tailwind CSS | Pengembangan desain minimalis yang cepat, responsif, & sistem utilitas. |
| **Backend Runtime** | Node.js | Pengolahan API yang asinkron, sangat cocok untuk aplikasi intensif I/O (unggahan dokumen/foto). |
| **Database** | PostgreSQL | Pangkalan data relasional andal untuk manajemen RBAC, dokumen, dan riwayat aktivitas. |
| **ORM Database** | Drizzle ORM | Pemetaan *database* yang ringan, berkinerja tinggi, dan terintegrasi mulus dengan TypeScript. |

---

## 4. Kebutuhan Fitur (Functional Requirements)

### 4.1 Modul Frontend (Sisi Publik)
1.  **Global Header (Sticky):** Navigasi situs yang terus mengikuti arah gulir pengguna, efek *glassmorphism* tembus pandang, dan memiliki *Call-to-Action* (CTA) khusus ke "Ruang Pers".
2.  **Dynamic Hero Banner:** Komponen tayangan geser (*slider*) layar penuh untuk foto aksi pimpinan kualitas tinggi, dipadukan dengan *headline* teks yang elegan.
3.  **Live Agenda Tracker:** Lini masa (*timeline*) interaktif untuk memantau keberadaan Gubernur, Wagub, dan Sekda hari ini dengan sistem tab terpisah. Otomatis menggunakan zona waktu WITA (Waktu Indonesia Tengah).
4.  **Smart Press-Room:** Fitur spesifik bagi jurnalis. Artikel berita menampilkan tombol khusus untuk mengunduh paket siaran pers (format `.docx`) dan koleksi foto resolusi tinggi (format `.zip`).
5.  **Galeri Multimedia:** Penataan foto kolase (*masonry grid*) bergaya tanpa bingkai (*frameless*) untuk dokumentasi visual dan integrasi video.

### 4.2 Modul Transparansi (PPID)
1.  **Smart Document Table:** Pusat unduhan dokumen (Renstra, Renja, Maklumat Pelayanan) yang dipisahkan berdasarkan kategori. Dilengkapi kolom pencarian instan (*live search*).
2.  **In-App PDF Viewer:** Pratinjau langsung untuk dokumen publik di dalam peramban (*browser*) tanpa memaksa pengguna mengunduh berkas.
3.  **Formulir Interaktif PPID:** Form pengajuan informasi publik multilangkah (*multi-step*) untuk mengurangi beban kognitif warga pemohon.

### 4.3 Modul Backend / CMS (Sisi Admin)
Sistem *backend* dilindungi oleh lapisan *Role-Based Access Control* (RBAC).

| Peran (Role) | Akses & Kewenangan |
| :--- | :--- |
| **Super Admin** | Akses penuh, manajemen pengguna, penyiapan konfigurasi utama sistem. |
| **Staf Keprotokolan**| Input, ubah, dan hapus Agenda Pimpinan. Mengelola detail waktu, lokasi, dan pakaian dinas acara. |
| **Staf Kehumasan** | Publikasi berita (menggunakan *Rich Text Editor*), unggah galeri, dan manajer aset *Press-Room*. |
| **Staf PPID** | Unggah dokumen tata kelola (Renstra/LAKIP) dan membalas pesan permintaan informasi dari warga. |

**Fitur Pendukung CMS:**
*   **Activity Log:** Perekaman aktivitas secara otomatis (Siapa, Melakukan Apa, Kapan) ke tabel audit PostgreSQL.
*   **Scheduled Publishing:** Opsi penyimpanan konsep (*draft*) dan penentuan tanggal/jam tayang otomatis untuk rilis berita.
*   **Automated Agenda Status Scheduler (WITA):** Pekerjaan latar belakang (*cron worker*) secara otomatis mengubah status agenda pimpinan menjadi **"Berlangsung"** saat waktu WITA sama dengan jam mulai acara yang di-input, dan secara otomatis memperbarui status menjadi **"Selesai"** 2 jam setelah jam mulai acara.
*   **Push Notifications:** Integrasi pengiriman peringatan saat ada pengajuan form PPID baru masuk (via Email atau Bot Telegram internal).

---

## 5. Alur Sistem (Flowcharts)

### 5.1 Alur Pengunjung Frontend

```mermaid
graph TD
    A[Buka Website Adpim Sulteng] --> B{Navigasi Utama}
    B --> C[Banner Beranda Utama]
    B --> D[Tracker Agenda Pimpinan]
    B --> E[Berita & Rilis Kebijakan]
    B --> F[Pusat Transparansi PPID]
    
    C --> G[CTA: Lihat Jadwal Hari Ini]
    
    D --> H[Filter: Gubernur]
    D --> I[Filter: Wagub]
    D --> J[Filter: Sekda]
    
    E --> K[Buka Detail Berita]
    K --> L[Klik: Unduh Paket Pers untuk Jurnalis]
    
    F --> M[Pilih Tab: Renstra/Renja/SOP]
    M --> N[Pratinjau PDF di Browser]
    M --> O[Unduh File Dokumen]
    F --> P[Isi Form Permintaan Informasi Publik]