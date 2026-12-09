# Spesifikasi Proyek: Sistem Informasi Profil Perusahaan CV. Valtech Indonesia (Context-Aware Adaptive UI)

## 1. Konteks Akademik & Tujuan Sistem
Proyek ini merupakan implementasi Tugas Akhir:
**"Rancang Bangun Sistem Informasi Profil Perusahaan Menggunakan Pendekatan Context-Aware Adaptive User Interface Berbasis Rule-Based (Studi Kasus: CV. Valtech Indonesia)"**

### Stack Teknologi & Deployment
* **Framework:** Next.js (App Router + TypeScript)
* **Styling:** Tailwind CSS
* **Target Deployment:** Cloudflare Pages (menggunakan *static export* `output: 'export'` dan `images: { unoptimized: true }` pada `next.config.mjs`).

### Prinsip Utama Eksperimen (Wajib Dipenuhi)
Website wajib memiliki **dua mode tampilan dengan konten yang 100% identik** untuk keperluan pengujian komparatif (*System Usability Scale* / SUS & kinerja tugas):
1. **Mode Non-Adaptif (`standard` / baseline):** Tampilan responsif yang mereplikasi **100% struktur, tata letak, warna, teks, header, dan footer** dari 5 tangkapan layar website CV. Valtech Indonesia tanpa menjalankan mesin aturan adaptasi.
2. **Mode Adaptif (`adaptive`):** Menambahkan lapisan *Context-Aware Adaptive UI* berbasis *Rule-Based* (`IF-THEN`) di atas tampilan dasar tersebut.

---

## 2. Komponen Global: Header & Footer (Wajib Sama Persis di Semua Halaman)

### A. Header (Navbar Atas)
* **Posisi Kiri:** Logo CV. Valtech Indonesia (ikon microchip dengan kurung sudut biru-teal di kiri dan merah-oranye di kanan, tulisan `CV. VAL TECH` dan sub-teks `TECHNOLOGY IS OUR FUTURE`).
* **Posisi Kanan:** 5 tautan menu navigasi sejajar horizontal (tanpa menu "Tentang"):
  1. `Home` (`/`)
  2. `Portofolio` (`/portofolio`)
  3. `Layanan` (`/layanan`)
  4. `Blog` (`/blog`)
  5. `Hubungi Kami` (`/kontak`)
* **Indikator Aktif:** Tautan halaman yang sedang dibuka berwarna merah-oranye (`#E04F33`), sedangkan tautan lainnya berwarna abu-abu gelap (`#334155`).
* **Garis Bawah Header:** Garis horizontal tipis berwarna merah-oranye (`#E04F33`, tebal `2px`) membentang penuh di bawah header.

### B. Footer (Bagian Bawah Hitam Gelap)
* **Latar Belakang:** Hitam kebiruan sangat gelap (`#0B1118`) dengan garis batas atas tipis berwarna merah-oranye (`#E04F33`, tebal `3px`).
* **Struktur Grid (4 Kolom Sejajar pada Desktop):**
  1. **Kolom 1 (Identitas):** Kotak putih persegi dengan sudut membulat (`rounded-md`, padding lega) berisi logo lengkap `CV. VAL TECH - TECHNOLOGY IS OUR FUTURE`.
  2. **Kolom 2 (Layanan Kami):**
     * Judul kolom (putih tebal): `Layanan Kami`
     * Daftar tautan (putih):
       * `Pembuatan Website`
       * `Pengembangan Aplikasi Web`
       * `Pemasangan Server`
  3. **Kolom 3 (Blog):**
     * Judul kolom (putih tebal): `Blog`
     * Daftar tautan (putih):
       * `Artikel 1`
  4. **Kolom 4 (Kontak):**
     * Judul kolom (putih tebal): `Kontak`
     * Daftar informasi (putih):
       * `Palm Hills , Balikpapan`
       * `+6281256406605`
       * `valtechindonesia@gmail.com`

---

## 3. Konten Aktual & Struktur Per Halaman (Berdasarkan 5 Gambar Referensi)

### Halaman 1: Home (`/`) â€” *Referensi Gambar `valtech.id_(Nest Hub Max).jpg`*
1. **Section 1 â€” Hero Section (2 Kolom):**
   * *Teks Kiri:*
     * Eyebrow kecil merah-oranye: `Selamat Datang di VAL TECH`
     * Headline besar hitam: `Wujudkan Transformasi Digital Bisnis Anda Bersama Kami`
     * Paragraf deskripsi: Layanan lengkap dalam pembuatan situs web, mulai dari perencanaan, desain, pengembangan, hingga pemeliharaan, dengan dukungan tim ahli yang profesional dan berpengalaman untuk memaksimalkan potensi digital bisnis Anda.
     * Tombol CTA merah-oranye (`#E04F33`): `Hubungi Kami` (mengarah ke `/kontak`).
   * *Gambar Kanan:* Kartu putih besar berbayang lembut (`shadow-lg rounded-xl`) menampilkan logo besar `CV. VAL TECH â€” TECHNOLOGY IS OUR FUTURE`.
2. **Section 2 â€” Layanan (3 Kartu Sejajar):**
   * Judul kecil merah-oranye rata kiri: `LAYANAN`
   * Sub-judul hitam: `Kami menawarkan layanan yang membantu perkembangan bisnis Anda.`
   * *Grid 3 Kartu (Gambar di atas, label judul merah-oranye rata tengah di bawah):*
     1. Gambar mockup responsif multi-perangkat (desktop, laptop, tablet, HP) $\rightarrow$ Label: `Pembuatan Website`
     2. Gambar tampilan antarmuka web modern (mobil sport di layar laptop) $\rightarrow$ Label: `Pengembangan Aplikasi Web`
     3. Gambar kabel jaringan / server rack $\rightarrow$ Label: `Pemasangan Server`
3. **Section 3 â€” Banner CTA Gelap 1 (Full Width):**
   * Latar belakang gelap `#0B1118`, teks rata tengah:
   * Judul putih: `Bingung Mulai Dari Mana?` diikuti teks merah-oranye (`#E04F33`): `Konsultasikan Saja`
   * Tombol merah-oranye di bawahnya: `Hubungi Kami`
4. **Section 4 â€” Portofolio (Grid 3 Kolom + 1 Tengah Bawah):**
   * Judul kecil merah-oranye rata kiri: `PORTOFOLIO`
   * Sub-judul hitam: `Daftar Project yang pernah kami kerjakan`
   * *4 Kartu Proyek (Screenshot website di atas, judul proyek merah-oranye rata tengah di bawah):*
     1. `Website PMB ITK`
     2. `Website E-Learning Inbeta`
     3. `Website PMB Inbeta`
     4. `Website Inbeta` (berada di baris kedua, posisi tengah)
5. **Section 5 â€” Banner CTA Gelap 2 (Full Width):**
   * Latar belakang gelap `#0B1118`, teks rata tengah:
   * Judul putih: `Siap Bangun Website mu?`
   * Tombol merah-oranye di bawahnya: `Hubungi Kami`
6. **Section 6 â€” Frequently Asked Question (FAQ Accordion):**
   * Judul kecil merah-oranye rata kiri: `FREQUENTLY ASKED QUESTION`
   * Sub-judul hitam: `temukan pertanyaan-pertanyaan yang umum ditanyakan dalam proses pembuatan website`
   * *9 Baris Accordion berwarna merah-oranye (`#E04F33`) dengan teks putih dan ikon panah atas/bawah di kanan:*
     1. `1. Layan VAL TECH` (Terbuka secara default: *"layanan profesional yang bertujuan untuk menciptakan dan mengembangkan situs web sesuai dengan kebutuhan dan preferensi Anda. Tim kami ahli dalam merancang, membangun, dan mengoptimalkan situs web agar sesuai dengan visi bisnis dan target audiens Anda."*)
     2. `2. Apakah saya perlu memiliki pengalaman teknis untuk menggunakan jasa pembuatan website?`
     3. `3. Berapa lama waktu yang dibutuhkan untuk membuat sebuah website?`
     4. `4. Bagaimana dengan desain website?`
     5. `5. Berapa biaya pembuatan website?`
     6. `6. Apakah saya mendapatkan dukungan teknis setelah website selesai dibuat?`
     7. `7. Bagaimana saya bisa memulai proses pembuatan website dengan tim Anda?`
     8. `8. Bagaimana dengan keamanan situs web?`
     9. `9. Apakah saya memiliki hak kepemilikan penuh atas situs web setelah pembuatannya?`

### Halaman 2: Portofolio (`/portofolio`) â€” *Referensi Gambar `valtech.id_portofolio(Nest Hub Max).jpg`*
* Judul tengah merah-oranye: `PORTOFOLIO`
* Sub-judul tengah hitam tebal: `Daftar Proyek yang pernah kami kerjakan`
* Grid 3 kartu di baris atas dan 1 kartu di tengah baris bawah (`Website PMB ITK`, `Website E-Learning Inbeta`, `Website PMB Inbeta`, `Website Inbeta`) lengkap dengan screenshot masing-masing.

### Halaman 3: Layanan (`/layanan`) â€” *Referensi Gambar `valtech.id_service(Nest Hub Max).jpg`*
1. **Header Halaman (Rata Tengah):**
   * Judul merah-oranye: `Layanan Kami`
   * Sub-judul hitam: `Valtech menyediakan beberapa layanan untuk menunjang kebutuhan IT pada bisnis anda`
2. **Daftar 3 Layanan (Tata Letak Zig-Zag / Teks Kiri - Gambar Kanan):**
   * *Item 1:* Judul merah-oranye `Pembuatan Website` + paragraf deskripsi (kiri) | Gambar mockup perangkat responsif (kanan).
   * *Item 2:* Judul merah-oranye `Pengembangan Aplikasi Web` + paragraf deskripsi (kiri) | Gambar aplikasi web otomotif (kanan).
   * *Item 3:* Judul merah-oranye `Pemasangan Server` + paragraf deskripsi (kiri) | Gambar instalasi kabel server (kanan).
3. **Banner CTA Biru (Rounded Card Tengah):**
   * Kartu biru cerah (`#2B7AE4`, `rounded-xl`) berisi:
     * Kiri: Logo `CV. VAL TECH` (versi biru-oranye).
     * Kanan: Judul putih `Tertarik untuk membuat Website bersama kami?` + tombol hijau (`#22A559`) `Diskusi Via Whatsapp` (`https://wa.me/6281256406605`).
4. **Section Alur Pemesanan (Grid 3x2 â€” 6 Kartu):**
   * Judul tengah merah-oranye: `Bagaimana Cara Pemesanannya?`
   * Sub-judul tengah hitam: `Bikin Website sesuai kebutuhan, cukup hubungi kami dan konsultasikan kebutuhan anda`
   * 6 Kartu putih berbayang (`rounded-xl shadow-md`):
     1. Logo Valtech + label `Konsultasi`
     2. Logo Valtech + label `Proposal`
     3. Logo Valtech + label `Work in Progress`
     4. Logo Valtech + label `Feedback`
     5. Logo Valtech + label `Finishing`
     6. Foto jabat tangan tim + label `After Sales Support`

### Halaman 4: Blog (`/blog`) â€” *Referensi Gambar `valtech.id_blog(Nest Hub Max).jpg`*
* Konten terpusat di tengah layar:
* 1 Kartu putih berbayang (`rounded-xl shadow-md`) berisi logo besar `CV. VAL TECH â€” TECHNOLOGY IS OUR FUTURE` di bagian atas kartu, dipisahkan garis tipis, dan tautan judul merah-oranye `Artikel 1` di bagian bawah kartu (dapat diklik untuk membuka halaman detail artikel `/blog/artikel-1`).

### Halaman 5: Hubungi Kami (`/kontak`) â€” *Referensi Gambar `valtech.id_contact(Nest Hub Max).jpg`*
1. **Section 1 â€” Info Kontak & Jam Operasional (2 Kolom):**
   * *Kiri:*
     * Label kecil: `Butuh Bantuan?`
     * Heading hitam tebal: `Kontak Kami untuk berkonsultasi mengenai kebutuhan website anda, atau jika anda menemukan kendala atau kesulitan.`
     * Sub-teks: `Tim kami tersedia pada :`
     * Jadwal merah-oranye tebal: `SENIN - JUMAT pukul 09:00 - 16:00 (WITA)`
     * Tombol merah-oranye (`#E04F33`): `Hubungi Kami`
     * Teks kecil: `atau email di :`
     * Tautan email merah-oranye: `valtechindonesia@gmail.com`
   * *Kanan:* Foto ruang rapat/kantor modern minimalis dengan sudut membulat (`rounded-xl shadow-md`).
2. **Section 2 â€” Banner CTA Biru:**
   * Kartu biru cerah (`#2B7AE4`, `rounded-xl`):
     * Kiri: Foto ruang kantor modern yang sama (`rounded-lg`).
     * Kanan: Judul putih `Tertarik untuk membuat Website bersama kami?` + tombol hijau (`#22A559`) `Diskusi Via Whatsapp`.
3. **Section 3 â€” FAQ Accordion:**
   * Menampilkan blok `FREQUENTLY ASKED QUESTION` dengan 9 item accordion merah-oranye yang identik dengan halaman Home.

---

## 4. Arsitektur Context-Aware Adaptive UI (Rule-Based)
Sesuai ruang lingkup penelitian, konteks adaptasi dibatasi pada **4 dimensi**: **jenis perangkat**, **ukuran layar**, **preferensi pengguna**, dan **pola interaksi** yang dapat diakses di sisi klien. Implementasikan 3 komponen adaptasi (Miraz dkk., 2021) sesuai detail pada `adaptive-ui.md`:

1. **Context Detector (`Afferential`):** Mendeteksi `isTouchDevice` (jenis perangkat), `viewportWidth` (ukuran layar), `prefersReducedMotion` & preferensi eksplisit di `localStorage` (`systemMode`, `highContrast`, `largeText`, `visitorRole`, `adaptationRejected`), serta jejak pola interaksi (`faqClickCount`, `serviceInterestScore`, `portfolioInterestScore`).
2. **Rule Engine (`Inferential`):** Mengevaluasi 8 aturan eksplisit `IF-THEN` (**R01â€“R08**):
   * **R01 (Preferensi - Tinggi):** `highContrast === true` $\rightarrow$ Tema kontras tinggi WCAG AAA.
   * **R02 (Preferensi - Tinggi):** `largeText === true` $\rightarrow$ Skala font `1.22x` dan pembesaran target sentuh.
   * **R03 (Preferensi - Tinggi):** `prefersReducedMotion === true` $\rightarrow$ Nonaktifkan animasi/transisi CSS.
   * **R04 (Jenis Perangkat - Sedang):** `isTouchDevice === true` $\rightarrow$ Perbesar area sentuh (`min-h-[48px]`) dan jarak antar-elemen interaktif.
   * **R05 (Preferensi - Sedang):** `visitorRole === 'client'` $\rightarrow$ Prioritaskan **Layanan** di atas; `visitorRole === 'partner'` $\rightarrow$ Prioritaskan **Portofolio** di atas.
   * **R06 (Ukuran Layar - Rendah):** `viewportWidth <= 480 && visitorRole === 'default'` $\rightarrow$ Tampilkan sorotan **Layanan** & tombol cepat **Hubungi Kami / WhatsApp** di atas pada layar seluler, serta ringkas kartu **Portofolio**.
   * **R07 (Pola Interaksi - Rendah):** `faqClickCount >= 2` $\rightarrow$ Munculkan pintasan cepat **Konsultasi WhatsApp** di bawah FAQ.
   * **R08 (Pola Interaksi - Rendah):** `visitorRole === 'default' && (portfolioInterestScore >= 2 || serviceInterestScore >= 2)` $\rightarrow$ Prioritaskan bagian **Portofolio** atau **Layanan** di halaman Home berdasarkan halaman/kartu yang paling sering diakses pengguna.
   * *Resolusi Konflik:* Mode `non-adaptive` atau `adaptationRejected === true` menonaktifkan R01â€“R08. Pilihan eksplisit pengguna (`R01, R02, R05`) selalu mengalahkan deteksi otomatis (`R03, R04, R06, R07, R08`).
3. **UI Adapter & Adaptation Control Bar:** Menerapkan atribut `data-*` ke elemen `<html>`, menyusun ulang *section* Home secara dinamis tanpa mengubah isi teks maupun Header/Footer, serta menyediakan panel kontrol mengambang di pojok kanan bawah untuk pengaturan pengujian SUS, kontrol aksesibilitas, tombol *"Gunakan Tampilan Standar"*, dan inspeksi status 4 konteks & aturan aktif.
