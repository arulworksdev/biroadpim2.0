# 1. Design Philosophy

- **Overall style:** Alami (earthy), editorial, modern, dan sangat profesional. Gaya ini memadukan kredibilitas korporat dengan penceritaan (storytelling) yang berorientasi pada misi layaknya sebuah LSM (NGO).
- **Visual identity:** Berakar pada alam. Sangat bergantung pada fotografi bergaya dokumenter berkualitas tinggi yang dibingkai oleh ruang kosong (whitespace) yang luas serta tipografi yang bersih.
- **Personality:** Berwibawa, penuh harapan, mendesak, dan transparan.
- **Emotion:** Menginspirasi rasa tanggung jawab terhadap lingkungan dan mendorong aksi komunitas.
- **Target audience:** Mitra korporat, donatur, pendukung kelestarian lingkungan, dan relawan komunitas.
- **UI principles:**
  - *Photography-First:* Gambar memegang peran utama untuk membangun ikatan emosional.
  - *High Contrast Typography:* Teks tajam dengan tingkat keterbacaan yang sangat tinggi.
  - *Breathable Layout:* Penggunaan ruang negatif (negative space) secara ekstensif untuk mencegah beban kognitif berlebih.
- **Design goals:** Mengomunikasikan dampak nyata restorasi mangrove dengan jelas, sambil memberikan alur tanpa hambatan bagi pengguna untuk mempelajari lebih lanjut atau ikut terlibat.

---

# 2. Color System

Palet warna terinspirasi dari alam: tanah, dedaunan, dan air, yang dikontraskan dengan warna putih digital yang bersih.

- **Primary (Brand)**
  - HEX: `#1A3628` (Deep Forest Green)
  - RGB: `26, 54, 40`
  - Usage: Latar belakang footer, teks logo utama.
  - Contrast recommendation: Sangat baik di atas putih; wajib menggunakan teks putih jika warna ini dijadikan latar belakang.

- **Accent / Action (Crucial for Conversion)**
  - HEX: `#A75D42` (Earthy Terracotta / Rust)
  - RGB: `167, 93, 66`
  - Usage: Semua tombol CTA utama, teks statistik dampak (angka besar), state aktif, panah navigasi pada testimoni.
  - Contrast recommendation: Lulus standar WCAG AA untuk teks berukuran besar di atas latar belakang putih.

- **Background & Surface**
  - **Background Primary:** `#FFFFFF` (Pure White) - Digunakan pada sebagian besar halaman.
  - **Surface/Section Secondary:** `#F9FAFB` (Very Light Gray) - Diinferensi untuk pemisah antar seksi yang halus (seperti area testimoni).

- **Typography**
  - **Text Primary:** `#111827` (Near Black) - Judul utama dan teks isi dengan penekanan tinggi.
  - **Text Secondary:** `#4B5563` (Charcoal Gray) - Teks isi standar (body copy) dan deskripsi.
  - **Text Muted:** `#9CA3AF` (Light Gray) - Teks eyebrow (mis. "OUR FOCUS"), dan angka latar belakang dekoratif yang besar ("01", "02").

- **Overlays & Borders**
  - **Overlay Colors:** Linear Gradient dari `rgba(0,0,0,0.2)` di bagian atas menuju `rgba(0,0,0,0.7)` di bagian bawah untuk memastikan H1 terbaca di atas gambar Hero.
  - **Border / Divider:** `#E5E7EB` (Subtle Gray) - Digunakan untuk garis pemisah di footer dan antar bagian.

---

# 3. Typography

Desain ini menggunakan sans-serif geometris yang bersih, terlihat sangat profesional, dan mudah dibaca.

- **Font Family:** `Plus Jakarta Sans` atau `Inter` (Google Fonts). Keduanya sangat sesuai dengan nuansa bersih dan modern dari referensi.
- **Fallback Fonts:** `Helvetica Neue`, `Arial`, `sans-serif`.

**Font Hierarchy (Ukuran Desktop):**
- **H1 (Hero Title):** 64px | Line Height: 1.1 | Font Weight: 600 (SemiBold) | Color: White
- **H2 (Section Titles):** 40px | Line Height: 1.2 | Font Weight: 600 (SemiBold) | Color: Text Primary
- **H3 (Card Titles):** 24px | Line Height: 1.3 | Font Weight: 600 (SemiBold) | Color: Text Primary
- **Eyebrow (Section Labels):** 12px | Line Height: 1.5 | Font Weight: 500 (Medium) | Letter Spacing: `0.1em` (Uppercase) | Color: Text Muted
- **Body Large (Hero Subtitle):** 18px | Line Height: 1.6 | Font Weight: 400 (Regular) | Color: White / Light Gray
- **Body Standard (Descriptions):** 16px | Line Height: 1.6 | Font Weight: 400 (Regular) | Color: Text Secondary
- **Stat Numbers (Impact):** 56px | Line Height: 1 | Font Weight: 500 (Medium) | Color: Terracotta (`#A75D42`)
- **Decorative Numbers (Process):** 120px | Line Height: 1 | Font Weight: 300 (Light) | Color: `#F3F4F6`

---

# 4. Layout System

- **Grid:** Sistem grid responsif standar 12 kolom.
- **Container width:** Lebar maksimal (max-width) `1280px` rata tengah, dengan padding sisi `24px` untuk layar yang lebih kecil.
- **Navbar height:** Sekitar `80px` hingga `100px`.
- **Card spacing:** Gap sebesar `32px` antar kolom pada tata letak 3 kolom.
- **Section spacing:** Sangat longgar. Margin vertikal sekitar `120px` hingga `160px` antar seksi besar agar konten terasa lega.
- **Border radius scale:**
  - `0px` (Tajam): Gambar dan kartu tidak memiliki sudut membulat. Ini memberikan kesan mentah (raw), ala majalah/cetak.
  - `9999px` (Pill): Tombol CTA utama membulat sempurna (fully rounded).
- **Elevation / Shadows:** Hampir tidak ada bayangan (drop shadow). Desain ini mengandalkan tata letak (layout), jarak (spacing), dan kontras gambar alih-alih bayangan berlapis (flat design aesthetic).

---

# 5. Component Library

**1. Buttons (Tombol)**
- *Purpose:* Tindakan utama pengguna (CTA).
- *Variants:* Pill-shaped (`border-radius: 9999px`).
- *Styling:* Background Terracotta (`#A75D42`), Teks Putih, Padding `12px 24px`, Ukuran font `14px`, Weight `500`.
- *Text Link CTA:* Teks sebaris (inline), Warna Text Secondary, disertai panah kecil ke kanan (`->`). Hover: berubah menjadi Terracotta.

**2. Navigation Bar (Header)**
- *Structure:* Transparan di atas gambar hero. Logo di kiri, tautan navigasi rata tengah (Home, Our Focus, Impact, About Us), tombol CTA di kanan.
- *Styling:* Teks link 14px, Putih, Medium.

**3. Hero Section**
- *Structure:* Lebar penuh (full-width), tinggi penuh (`min-h-[80vh]` atau `min-h-screen`). Gambar latar belakang dengan gradasi gelap. Konten berada di tengah (H1, Subtitle, CTA).
- *Sub-Hero Bar:* Grid tiga kolom di bagian bawah hero yang menyoroti statistik penting dalam teks putih kecil sebelum pengguna melakukan scroll.

**4. Editorial Cards (Our Focus Section)**
- *Structure:* Grid 3 kolom.
- *Layout per kartu:* Gambar (rasio aspek 4:5 atau 1:1, sudut tajam) -> Teks Eyebrow -> Judul H3 -> Teks Body -> Text Link CTA.
- *Spacing:* Gap `16px` antara gambar dan teks; gap `8px` antara judul dan body.

**5. Impact Stats Widget**
- *Structure:* Grid asimetris. Sisi kiri berisi angka besar berwarna Terracotta yang ditumpuk dengan deskripsi singkat. Sisi kanan berisi galeri gambar bergaya *masonry* yang disusun selang-seling (staggered).

**6. Z-Pattern Process Blocks (How Collaboration Works)**
- *Structure:* Baris bolak-balik (Gambar Kiri / Teks Kanan, lalu Teks Kiri / Gambar Kanan).
- *Visual Elements:* Angka dekoratif berukuran masif dan berwarna abu-abu sangat terang ("01", "02", "03") diposisikan di belakang atau di atas judul H3 untuk menunjukkan urutan langkah.

**7. Testimonial Block**
- *Structure:* Layout 2 kolom. Kiri: Foto subjek (Persegi, tajam). Kanan: Kutipan teks berukuran cukup besar dan Nama/Peran.
- *Controls:* Tombol lingkaran Terracotta dengan panah putih diposisikan di ujung paling kiri dan kanan untuk navigasi korsel (carousel).

**8. Pre-Footer CTA**
- *Structure:* Gambar latar belakang full-width dengan overlay gelap. H2, Subtitle, dan Tombol Utama diletakkan rata kiri.

**9. Footer**
- *Structure:* Bagian atas: Logo di kiri, 4 kolom tautan di kanan. Bagian bawah: Teks legal (copyright) di kiri, ikon media sosial di kanan.
- *Styling:* Garis pembatas (divider) abu-abu halus (1px solid) memisahkan area tautan dan area legal.

---

# 6. Iconography

- **Icon style:** Minimalis, bentuk solid untuk logo sosmed, garis bersih (line-art) untuk elemen navigasi/panah.
- **Recommended icon library:** `Lucide` atau `Phosphor Icons`.
- **Suggested icon size:** Sosial media `20px` hingga `24px`.
- **Color usage:** Terracotta untuk ikon sosial media dan kontrol navigasi.
- **Stroke width:** Panah navigasi menggunakan garis tipis (`1.5px`) dengan geometri yang rapi.

---

# 7. Illustration Style

Desain ini **tidak** menggunakan ilustrasi (vektor/gambar kartun), melainkan sangat bergantung pada fotografi murni.
- **Photography Style:** Autentik, dokumenter, jurnalistik foto.
- **Subject:** Alam (mangrove, air, garis pantai) dan interaksi manusia (relawan, masyarakat lokal menanam pohon).
- **Tone:** Pencahayaan alami, pewarnaan sedikit *moody* / *earthy* (warna hijau dan cokelat ditekankan), tidak terlihat kaku seperti stok foto korporat pada umumnya.

---

# 8. Data Visualization Style

Tidak ada grafik garis/batang (charts) eksplisit pada desain. Sebagai gantinya, data ditampilkan menggunakan:
- **Statistika Teks Besar (Big Number Stats):** Menggunakan warna Terracotta (`#A75D42`), font berukuran masif (56px), dengan style medium.
- Informasi didesain layaknya infografis tipografi, bebas dari garis kisi (grid lines) atau sumbu-x/y, sehingga terintegrasi mulus dengan layout editorial.

---

# 9. Motion Design

*Diinferensi dari praktik terbaik untuk gaya editorial:*
- **Hover:**
  - Tombol: Sedikit digelapkan (`hover:brightness-90`) atau sedikit membesar (`scale-105`).
  - Gambar: Zoom masuk yang sangat lambat dan halus (subtle slow pan/zoom) di dalam kontainer yang *overflow-hidden* (durasi animasi `700ms` hingga `1000ms`, `ease-out`).
- **Fade & Slide:** Elemen teks dan seksi halaman harus perlahan muncul (fade-in) dan bergeser ke atas (`translate-y-4` ke `translate-y-0`) saat masuk ke dalam viewport (scroll reveal).
- **Carousel:** Transisi geser horizontal (slide) yang mulus (smooth ease) untuk testimoni.

---

# 10. UX Behavior

- **Navigation flow:** Alur cerita satu arah dari atas ke bawah. Dari pengenalan isu (Hero) -> Fokus aksi -> Bukti dampak (Statistik) -> Cara kerja (Proses) -> Bukti sosial (Testimoni) -> Ajakan bertindak (Pre-Footer CTA).
- **Visual hierarchy:** Pandangan pengguna diarahkan dengan skala tipografi yang tajam: H1 Hero -> Tombol Utama -> Gambar Besar -> Angka Statistik Terracotta.
- **Scanning behavior:** Memanfaatkan *F-pattern* untuk bagian yang banyak teks, dan *Z-pattern* tegas pada seksi "Cara Kerja" agar pembaca terus tertarik meluncur ke bawah.
- **Information density:** Sangat rendah. Desain dengan sengaja membiarkan banyak ruang kosong agar pengalaman membaca terasa tenang dan fokus.

---

# 11. Accessibility

- **Contrast:** Wajib memastikan gradasi hitam pada overlay hero image cukup gelap (minimal opacity 50%) agar H1 teks berwarna putih lulus standar WCAG AA.
- **Focus states:** Semua tombol dan tautan harus memiliki cincin fokus yang terlihat jelas (misalnya `ring-2 ring-terracotta ring-offset-2`) saat dinavigasi dengan keyboard.
- **ARIA & Alt Text:** Semua gambar dokumenter wajib memiliki tag deskriptif (misal: `alt="Relawan menanam bibit mangrove di perairan dangkal"`) karena gambar adalah komponen vital dari desain ini.

---

# 12. Responsive Rules

- **Desktop (1024px+):** Grid 3-kolom untuk kartu fitur, pola-Z saling silang untuk proses, layout side-by-side untuk statistik dampak. Margin 120px-160px.
- **Tablet (768px - 1023px):**
  - Kartu fitur menyusut menjadi grid 2-kolom (kartu ketiga rata tengah di bawahnya).
  - Blok Z-pattern ditumpuk secara vertikal (Gambar di atas, Teks di bawah).
  - Teks Hero menyusut (H1 menjadi `48px`).
- **Mobile (320px - 767px):**
  - **Stacking:** Seluruh layout ditumpuk menjadi grid 1-kolom.
  - **Navigation:** Berubah menjadi menu hamburger.
  - **Spacing:** Margin tebal antar seksi (`120px`) dikurangi drastis menjadi `64px`.
  - **Typography:** H1 Hero diturunkan ke ukuran `36px` atau `40px`.
  - **Testimonial:** Panah navigasi dipindahkan ke area bawah teks, bukan di sisi paling ujung kiri-kanan.

---

# 13. CSS Design Tokens

```css
:root {
  /* Colors */
  --color-brand: #1A3628;
  --color-terracotta: #A75D42;
  --color-terracotta-hover: #8C4E36;
  
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F9FAFB;
  
  --color-text-primary: #111827;
  --color-text-secondary: #4B5563;
  --color-text-muted: #9CA3AF;

  /* Typography */
  --font-primary: 'Plus Jakarta Sans', sans-serif;
  
  /* Spacing */
  --space-xs: 0.5rem;   /* 8px */
  --space-sm: 1rem;     /* 16px */
  --space-md: 1.5rem;   /* 24px */
  --space-lg: 2rem;     /* 32px */
  --space-xl: 4rem;     /* 64px */
  --space-section: 8rem; /* 128px */

  /* Radii */
  --radius-none: 0px;
  --radius-pill: 9999px;
}