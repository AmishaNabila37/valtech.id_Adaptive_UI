# Panduan Desain Visual & Tata Letak: CV. Valtech Indonesia

## 1. Spesifikasi Tata Letak Global (Header & Footer)
Setiap halaman pada aplikasi wajib dibungkus oleh komponen layout utama yang menjaga posisi Header dan Footer tetap konsisten dan identik dengan tampilan referensi `valtech.id`:

### A. Posisi Elemen Header (`<header>`)
* **Container:** Lebar penuh (`w-full`), latar belakang putih (`#FFFFFF`), tinggi `80px`, dengan padding horizontal responsif (`w-full px-4 sm:px-6 lg:px-10`).
* **Sisi Kiri (`flex items-center`):** Logo `CV. VAL TECH` dengan tinggi sekitar `48px`â€“`54px`.
* **Sisi Kanan (`flex items-center gap-8`):** Menu horizontal berurutan dari kiri ke kanan:
  `Home` | `Portofolio` | `Layanan` | `Blog` | `Hubungi Kami`
  * Font ukuran `15px`, *Medium* (`500`).
  * Menu aktif diberi warna `#E04F33` (*SemiBold*).
  * Pada layar seluler (`< 768px`), menu kanan berubah menjadi tombol ikon *hamburger* yang membuka *drawer* navigasi vertikal.
* **Garis Pembatas Bawah:** Border bawah penuh (`border-b-2 border-[#E04F33]`).

### B. Posisi Elemen Footer (`<footer>`)
* **Container:** Lebar penuh (`w-full`), latar belakang gelap (`#0B1118`), garis atas `border-t-4 border-[#E04F33]`, padding vertikal `py-14`.
* **Tata Letak Grid (`mx-auto w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-4 gap-10`):**
  * **Kolom 1 (Kiri):** Kartu putih persegi (`bg-white rounded-lg p-4 w-36 h-36 flex items-center justify-center`) berisi logo `CV. VAL TECH`.
  * **Kolom 2 (Tengah-Kiri):** Heading putih `Layanan Kami` (`mb-4 font-bold`), diikuti daftar vertikal `Pembuatan Website`, `Pengembangan Aplikasi Web`, `Pemasangan Server` (`text-sm text-gray-200 space-y-2`).
  * **Kolom 3 (Tengah-Kanan):** Heading putih `Blog` (`mb-4 font-bold`), diikuti tautan `Artikel 1` (`text-sm text-gray-200`).
  * **Kolom 4 (Kanan):** Heading putih `Kontak` (`mb-4 font-bold`), diikuti teks vertikal `Palm Hills , Balikpapan`, `+6281256406605`, dan `valtechindonesia@gmail.com` (`text-sm text-gray-200 space-y-2`).

---

## 2. Peta Posisi Teks & Gambar Per Halaman (Mode Standar / Baseline)

### Halaman 1: Home (`/`)
Susunan vertikal dari atas ke bawah:
1. **Hero Section (`py-16 mx-auto w-full px-4 sm:px-6 lg:px-10`):**
   * **Grid 2 Kolom (`grid-cols-1 md:grid-cols-12 gap-10 items-center`):**
   * **Kolom Kiri (7 kolom, rata kiri):**
     * Teks kecil `#E04F33` (`text-xs font-semibold mb-2`): *Selamat Datang di VAL TECH*
     * Heading H1 hitam `#1E293B` (`text-3xl md:text-4xl font-bold leading-tight mb-4`): *Wujudkan Transformasi Digital Bisnis Anda Bersama Kami*
     * Paragraf abu-abu `#475569` (`text-sm leading-relaxed mb-6`): Deskripsi layanan pembuatan situs web CV. Valtech Indonesia.
     * Tombol kotak membulat (`bg-[#E04F33] text-white text-xs font-semibold px-6 py-2.5 rounded`): *Hubungi Kami*
   * **Kolom Kanan (5 kolom, rata tengah):**
     * Kartu putih berbayang (`bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 flex justify-center items-center`) berisi gambar logo besar `CV. VAL TECH`.
2. **Section Layanan (`py-12 mx-auto w-full px-4 sm:px-6 lg:px-10`):**
   * Header bagian rata kiri: Label merah-oranye uppercase `LAYANAN` (`text-xs font-bold tracking-wider text-[#E04F33]`), diikuti sub-judul `Kami menawarkan layanan yang membantu perkembangan bisnis Anda.` (`text-sm font-semibold text-slate-800 mb-8`).
   * **Grid 3 Kartu (`grid-cols-1 md:grid-cols-3 gap-8`):**
     * Setiap kartu (`bg-white rounded-xl shadow-md overflow-hidden border border-slate-100`):
       * Bagian atas kartu: Gambar foto penuh lebar dengan tinggi tetap (`h-44 w-full object-cover`).
       * Bagian bawah kartu: Area teks putih (`py-4 px-3 text-center`) berisi judul layanan berwarna `#E04F33` (`text-sm font-semibold`).
3. **Banner CTA Gelap 1 (`w-full bg-[#0B1118] py-14 text-center px-4`):**
   * Baris 1: Teks putih `Bingung Mulai Dari Mana? ` + span merah-oranye `#E04F33` `Konsultasikan Saja` (`text-xl md:text-2xl font-bold mb-6`).
   * Baris 2: Tombol tengah `bg-[#E04F33] text-white text-xs font-semibold px-6 py-2.5 rounded` bertuliskan `Hubungi Kami`.
4. **Section Portofolio (`py-14 mx-auto w-full px-4 sm:px-6 lg:px-10`):**
   * Header bagian rata kiri: Label merah-oranye uppercase `PORTOFOLIO`, sub-judul `Daftar Project yang pernah kami kerjakan` (`mb-8`).
   * **Grid Kartu Proyek (`grid-cols-1 md:grid-cols-3 gap-6`):**
     * 3 kartu pertama mengisi kolom 1, 2, dan 3 pada baris pertama (`Website PMB ITK`, `Website E-Learning Inbeta`, `Website PMB Inbeta`).
     * Kartu ke-4 (`Website Inbeta`) ditempatkan pada baris kedua tepat di **kolom tengah** (`md:col-start-2`).
     * Struktur tiap kartu: Screenshot halaman web di atas (`h-48 w-full object-cover object-top border-b`) + judul proyek warna `#E04F33` rata tengah di bawah (`py-3.5 text-sm font-semibold`).
5. **Banner CTA Gelap 2 (`w-full bg-[#0B1118] py-14 text-center px-4`):**
   * Judul putih `Siap Bangun Website mu?` (`text-xl md:text-2xl font-bold mb-6`) + tombol `Hubungi Kami` warna `#E04F33`.
6. **Section FAQ (`py-14 mx-auto w-full px-4 sm:px-6 lg:px-10`):**
   * Header bagian rata kiri: Label merah-oranye `FREQUENTLY ASKED QUESTION`, sub-judul `temukan pertanyaan-pertanyaan yang umum ditanyakan dalam proses pembuatan website` (`mb-6`).
   * **Daftar Accordion Vertikal (`space-y-1.5`):**
     * Header setiap item: Bar persegi panjang berwarna `#E04F33` (`px-5 py-3.5 flex justify-between items-center text-white text-sm font-medium cursor-pointer`).
     * Panel jawaban (saat terbuka): Kotak putih dengan border tipis di bawah bar merah-oranye (`p-4 bg-white border border-slate-200 text-slate-700 text-xs leading-relaxed`).

### Halaman 2: Portofolio (`/portofolio`)
* **Header Halaman (Rata Tengah, `pt-12 pb-8`):**
  * Judul merah-oranye `PORTOFOLIO` (`text-sm font-bold tracking-wider text-[#E04F33] mb-1`).
  * Sub-judul hitam tebal `Daftar Proyek yang pernah kami kerjakan` (`text-lg font-bold text-slate-800`).
* **Grid Kartu (`mx-auto w-full px-4 sm:px-6 lg:px-10 pb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`):**
  * 4 kartu proyek ditampilkan dalam grid 4 kolom pada desktop (`lg:grid-cols-4`) agar satu baris memuat 4 kartu.

### Halaman 3: Layanan (`/layanan`)
1. **Header Halaman (Rata Tengah, `pt-12 pb-10`):**
   * Judul merah-oranye `Layanan Kami` (`text-base font-bold text-[#E04F33] mb-1`).
   * Sub-judul hitam `Valtech menyediakan beberapa layanan untuk menunjang kebutuhan IT pada bisnis anda` (`text-xs md:text-sm font-semibold text-slate-700`).
2. **3 Baris Layanan (Kiri Teks, Kanan Gambar â€” `mx-auto w-full px-4 sm:px-6 lg:px-10 space-y-12`):**
   * Setiap baris menggunakan `grid-cols-1 md:grid-cols-12 gap-8 items-center`:
     * **Kolom Kiri (7 kolom, rata kiri):** Judul layanan berwarna `#E04F33` (`text-base font-bold mb-2`), diikuti paragraf penjelasan berwarna abu-abu gelap (`text-xs md:text-sm leading-relaxed text-slate-600`).
     * **Kolom Kanan (5 kolom):** Gambar foto ilustrasi layanan (`w-full h-52 object-cover rounded-lg shadow-sm`).
3. **Banner CTA Biru (`mx-auto w-full px-4 sm:px-6 lg:px-10 my-12`):**
   * Box berwarna biru `#2B7AE4` (`rounded-xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6`):
     * **Kiri (4 kolom, rata tengah):** Logo `CV. VAL TECH` dengan teks `CV. VAL TECH` berwarna gelap/putih agar kontras di atas latar biru.
     * **Kanan (8 kolom, rata kiri):** Judul putih besar `Tertarik untuk membuat Website bersama kami?` (`text-xl md:text-2xl font-bold mb-4`), diikuti tombol hijau `#22A559` (`px-5 py-2.5 rounded text-white text-xs font-semibold`) bertuliskan `Diskusi Via Whatsapp`.
4. **Grid Alur Pemesanan (`mx-auto w-full px-4 sm:px-6 lg:px-10 pb-16`):**
   * Header tengah: Judul merah-oranye `Bagaimana Cara Pemesanannya?` + sub-judul `Bikin Website sesuai kebutuhan, cukup hubungi kami dan konsultasikan kebutuhan anda` (`mb-8`).
   * **Grid 3 Kolom x 2 Baris (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6`):**
     * 5 kartu pertama (`Konsultasi`, `Proposal`, `Work in Progress`, `Feedback`, `Finishing`) menampilkan logo `CV. VAL TECH` di bagian atas kartu putih berbayang dan judul tahap rata tengah di bagian bawah.
     * Kartu ke-6 (`After Sales Support`) menampilkan foto tim berjabat tangan di bagian atas kartu dan label `After Sales Support` di bawah.

### Halaman 4: Blog (`/blog`)
* **Area Konten Utama (`min-h-[60vh] flex items-center justify-center px-6 py-16`):**
  * 1 Kartu terpusat di tengah area konten (`w-full bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 overflow-hidden text-center`):
    * Bagian atas kartu (`p-8 bg-white`): Logo besar `CV. VAL TECH â€” TECHNOLOGY IS OUR FUTURE`.
    * Garis pemisah tipis (`border-t border-slate-100`).
    * Bagian bawah kartu (`py-4 bg-slate-50/50`): Tautan judul berwarna `#E04F33` (`text-sm font-bold`) bertuliskan `Artikel 1`.

### Halaman 5: Hubungi Kami (`/kontak`)
1. **Section Info Kontak (2 Kolom â€” `mx-auto w-full px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center`):**
   * **Kolom Kiri (6 kolom, rata kiri):**
     * Label kecil hitam tebal `Butuh Bantuan?` (`text-xs font-bold mb-2`).
     * Heading hitam `Kontak Kami untuk berkonsultasi mengenai kebutuhan website anda, atau jika anda menemukan kendala atau kesulitan.` (`text-lg md:text-xl font-bold leading-snug mb-5`).
     * Teks `Tim kami tersedia pada :` (`text-sm font-bold text-slate-800`).
     * Jadwal merah-oranye `SENIN - JUMAT pukul 09:00 - 16:00 (WITA)` (`text-base font-bold text-[#E04F33] mb-4`).
     * Tombol merah-oranye `Hubungi Kami` (`bg-[#E04F33] text-white text-xs font-semibold px-5 py-2.5 rounded mb-4 inline-block`).
     * Teks kecil `atau email di :` (`text-xs font-semibold text-slate-700`) diikuti alamat `valtechindonesia@gmail.com` berwarna `#E04F33` (`text-xs font-medium`).
   * **Kolom Kanan (6 kolom):**
     * Foto ruang kantor/meeting modern dengan sudut membulat (`w-full max-w-md ml-auto rounded-2xl shadow-lg object-cover aspect-[4/3]`).
2. **Banner CTA Biru dengan Foto Kantor (`mx-auto w-full px-4 sm:px-6 lg:px-10 mb-14`):**
   * Box biru `#2B7AE4` (`rounded-xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8`):
     * **Kolom Kiri (5 kolom):** Foto ruang kantor modern yang sama di dalam kartu (`w-full rounded-xl shadow-md aspect-[4/3] object-cover`).
     * **Kolom Kanan (7 kolom, rata kiri):** Teks putih `Tertarik untuk membuat Website bersama kami?` (`text-xl md:text-2xl font-bold mb-4`) + tombol hijau `Diskusi Via Whatsapp` (`bg-[#22A559]`).
3. **Section FAQ (`mx-auto w-full px-4 sm:px-6 lg:px-10 pb-16`):**
   * Tata letak dan 9 daftar pertanyaan identik dengan Section FAQ pada halaman Home.

---

## 3. Perubahan Visual Saat Aturan Adaptif Aktif (`R01-R08`)
* **R01 (Kontras Tinggi):** Latar putih berubah menjadi `#000000`, teks hitam menjadi `#FFFFFF`, aksen merah-oranye `#E04F33` dan banner biru `#2B7AE4` berubah menjadi kuning kontras tinggi `#FFD60A` dengan teks `#000000` agar memenuhi rasio kontras WCAG AAA (`> 7:1`).
* **R02 (Huruf Besar):** Skala ukuran font seluruh elemen dinaikkan `1.22x` (`html[data-text-scale="large"]`) dan tinggi tombol dinaikkan minimal `50px`.
* **R03 (Reduced Motion):** Seluruh kelas `transition-*` dan animasi buka-tutup accordion FAQ dinonaktifkan (`duration-0`).
* **R04 (Perangkat Sentuh):** Padding pada 5 link menu Header, tombol CTA, dan bar FAQ diperbesar (`min-h-[48px]`) dengan jarak antar-baris FAQ diperlebar dari `6px` menjadi `14px`.
* **R05 (Peran Pengunjung di Home):**
  * Jika `Calon Klien`: Section **Layanan** naik tepat ke bawah **Hero Section**, diikuti **Banner Konsultasikan Saja**.
  * Jika `Calon Mitra`: Section **Portofolio** naik tepat ke bawah **Hero Section**.
* **R06 (Seluler Tanpa Peran):** Pada lebar layar `<= 480px`, Section **Layanan** dan tombol cepat WhatsApp/Hubungi Kami ditampilkan langsung di bawah Hero, sementara 4 kartu **Portofolio** diringkas menjadi daftar vertikal ringkas agar hemat guliran layar.
* **R07 (Pola Interaksi FAQ):** Jika pengguna membuka/klik minimal 2 item FAQ, tampilkan pintasan `Butuh Bantuan Langsung? Konsultasi via WhatsApp` di bawah blok FAQ.
* **R08 (Pola Interaksi Halaman):** Jika peran `default` dan skor minat layanan/portofolio mencapai ambang (`>=2`), urutan Home diprioritaskan ke bagian yang paling sering diakses (Layanan atau Portofolio) tanpa menghilangkan perilaku R06 pada layar kecil.
