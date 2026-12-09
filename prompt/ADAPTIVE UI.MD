# Spesifikasi Mesin Context-Aware Adaptive UI (Rule-Based)

## 1. Landasan Arsitektur & Batasan Konteks Penelitian
Sistem menerapkan pendekatan **Context-Aware Adaptive User Interface** bersifat **hibrida** (*Adaptive* otomatis oleh sistem dan *Adaptable* atas pilihan eksplisit pengguna) menggunakan logika eksplisit `IF-THEN` (*Rule-Based*) di sisi klien (*client-side*).

Sesuai ruang lingkup penelitian, konteks adaptasi dibatasi pada **4 dimensi yang dapat diakses di sisi klien**:
1. **Jenis Perangkat:** Deteksi input layar sentuh vs non-sentuh (`isTouchDevice`).
2. **Ukuran Layar:** Deteksi lebar viewport peramban (`viewportWidth`).
3. **Preferensi Pengguna:** Preferensi sistem operasi (`prefersReducedMotion`) dan preferensi eksplisit pengguna (`highContrast`, `largeText`, `visitorRole`).
4. **Pola Interaksi:** Jejak perilaku interaksi pengguna pada sesi berjalan maupun antar-kunjungan yang disimpan secara lokal di `localStorage` (`faqClickCount`, `pageVisitCounts`, dan `lastVisitedSection`).

### Pemisahan Mode Tampilan (Wajib untuk Pengujian SUS & Kinerja Tugas)
Aplikasi menyediakan dua mode tampilan dengan **konten yang 100% identik**:
1. **Mode Non-Adaptif (`standard` / baseline):** Hanya menerapkan *responsive web design* standar (CSS media queries) tanpa mengeksekusi aturan adaptasi `R01â€“R08`.
2. **Mode Adaptif (`adaptive`):** Menambahkan lapisan mesin aturan di atas tampilan responsif dasar.

---

## 2. Alur Kerja 3 Komponen Utama (Kerangka Miraz dkk., 2021)

### Tahap 1: Context Detector (`Afferential Component`)
Modul ini menangkap dan memperbarui parameter konteks pengguna secara *real-time* saat halaman dimuat (`mount`) maupun saat pengguna berinteraksi:

* **A. Konteks Perangkat & Ukuran Layar (Otomatis):**
  * `viewportWidth`: Lebar layar dalam piksel (`window.innerWidth`), khususnya mendeteksi layar seluler (`<= 480px` / `375px`).
  * `isTouchDevice`: Deteksi layar sentuh (`'ontouchstart' in window || navigator.maxTouchPoints > 0`).
* **B. Konteks Preferensi Pengguna (OS & Eksplisit di `localStorage`):**
  * `prefersReducedMotion`: Deteksi pengaturan animasi OS (`window.matchMedia('(prefers-reduced-motion: reduce)').matches`).
  * `systemMode`: `'adaptive' | 'non-adaptive'`
  * `highContrast`: `boolean` (default: `false`)
  * `largeText`: `boolean` (default: `false`)
  * `visitorRole`: `'default' | 'client' | 'partner'` (default: `'default'`)
  * `adaptationRejected`: `boolean` (default: `false` â€” bernilai `true` jika pengguna menolak adaptasi dan kembali ke tampilan standar).
* **C. Konteks Pola Interaksi (Pelacakan Perilaku di `localStorage`):**
  * `faqClickCount`: `number` (menghitung berapa kali pengguna membuka/mengklik item pertanyaan pada bagian FAQ).
  * `portfolioInterestScore`: `number` (bertambah otomatis saat pengguna membuka halaman `/portofolio` atau mengklik kartu proyek).
  * `serviceInterestScore`: `number` (bertambah otomatis saat pengguna membuka halaman `/layanan` atau mengklik kartu layanan).

---

### Tahap 2: Rule Engine (`Inferential Component`)
Mengevaluasi seluruh aturan `IF-THEN` berdasarkan data dari *Context Detector* dan menyelesaikan benturan aturan (*Conflict Resolution*).

#### Matriks Aturan Adaptasi (`R01 â€“ R08`)

| ID | Dimensi Konteks | Kondisi Pemicu (`IF`) | Komponen Terdampak | Aksi / Keluaran (`THEN`) | Jenis | Prioritas |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R01** | Preferensi User | `highContrast === true` | Skema warna global | Aktifkan tema kontras tinggi WCAG AAA (`#000000` latar, `#FFFFFF` teks, `#FFD60A` aksen dengan teks `#000000`) | Adaptable | **Tinggi (1)** |
| **R02** | Preferensi User | `largeText === true` | Tipografi & tombol | Perbesar skala ukuran huruf proporsional (`1.22x` / +22%) dan perluas dimensi tombol serta target sentuh | Adaptable | **Tinggi (1)** |
| **R03** | Preferensi User | `prefersReducedMotion === true` | Animasi & transisi | Nonaktifkan seluruh animasi/transisi CSS (`transition: none`, accordion FAQ buka-tutup instan) | Adaptive | **Tinggi (1)** |
| **R04** | Jenis Perangkat | `isTouchDevice === true` | Tombol, tautan menu, & bar FAQ | Perbesar area sentuh (*touch target* minimal tinggi `48px`, padding lega, jarak antar-elemen diperlebar) | Adaptive | **Sedang (2)** |
| **R05** | Preferensi User | `visitorRole === 'client'` ATAU `visitorRole === 'partner'` | Urutan bagian di halaman Home | â€¢ Jika `'client'`: tempatkan bagian **Layanan** & **Banner Konsultasi** di posisi teratas setelah Hero.<br>â€¢ Jika `'partner'`: tempatkan bagian **Portofolio** di posisi teratas setelah Hero. | Adaptable | **Sedang (2)** |
| **R06** | Ukuran Layar | `viewportWidth <= 480 && visitorRole === 'default'` | Tata letak halaman Home seluler | Tampilkan bagian **Layanan** dan tombol cepat **Hubungi Kami / WhatsApp** di bagian atas setelah Hero, serta ringkas tampilan kartu **Portofolio** | Adaptive | **Rendah (3)** |
| **R07** | Pola Interaksi | `faqClickCount >= 2` | Pintasan Konsultasi Cepat | Tampilkan bilah/tombol pintasan **"Butuh Bantuan Langsung? Konsultasi via WhatsApp"** tepat di bawah blok FAQ dan sebagai pintasan cepat agar pengguna yang banyak mencari jawaban tidak perlu berpindah halaman | Adaptive | **Rendah (3)** |
| **R08** | Pola Interaksi | `visitorRole === 'default' && (portfolioInterestScore >= 2 \|\| serviceInterestScore >= 2)` | Urutan bagian di halaman Home | Jika `portfolioInterestScore` lebih tinggi, otomatis naikkan bagian **Portofolio** ke urutan teratas setelah Hero pada kunjungan berikutnya; jika `serviceInterestScore` lebih tinggi, otomatis naikkan bagian **Layanan** ke urutan teratas setelah Hero | Adaptive | **Rendah (3)** |

#### Logika Penyelesaian Konflik (*Conflict Resolution*)
1. **Pengecualian Non-Adaptif & Penolakan Pengguna:** Jika `systemMode === 'non-adaptive'` ATAU `adaptationRejected === true`, seluruh aturan (`R01â€“R08`) dinonaktifkan dan antarmuka kembali ke tampilan responsif standar.
2. **Keunggulan Pilihan Eksplisit (*Adaptable* > *Adaptive*):** Aturan dari pilihan eksplisit pengguna (`R01`, `R02`, `R05`) **selalu mengalahkan** deteksi otomatis (`R03`, `R04`, `R06`, `R07`, `R08`).
   * *Contoh 1:* Jika pengguna memilih peran `'partner'` (`R05`), maka susunan Home mengikuti `R05` meskipun `serviceInterestScore >= 2` (`R08`) atau lebar layar `<= 480px` (`R06`).
   * *Contoh 2:* Pada layar seluler `<= 480px` dengan peran `'default'`, jika `portfolioInterestScore >= 2` (`R08`), maka `R08` dapat menyesuaikan prioritas konten berdasarkan riwayat interaksi tanpa menghilangkan tombol kontak cepat seluler (`R06`).
3. **Urutan Prioritas:** Aturan yang tidak saling bertentangan dijalankan bersamaan berdasarkan tingkat prioritas (`Tinggi` > `Sedang` > `Rendah`), lalu urutan ID (`R01` hingga `R08`).

---

### Tahap 3: UI Adapter (`Efferential Component`)
Menerapkan keluaran aturan aktif ke antarmuka:
* Menyuntikkan atribut data ke elemen `<html>`:
  * `data-mode="adaptive" | "non-adaptive"`
  * `data-contrast="high" | "normal"`
  * `data-text-scale="large" | "normal"`
  * `data-touch="true" | "false"`
  * `data-reduced-motion="true" | "false"`
* Menyusun ulang urutan render *section* pada halaman Beranda (`/`) berdasarkan hasil evaluasi `R05`, `R06`, dan `R08`, serta menampilkan pintasan konsultasi cepat bila `R07` terpenuhiâ€”tanpa mengubah isi teks asli maupun struktur Header & Footer.

---

## 3. Spesifikasi Adaptation Control Bar (Kontrol Pengguna & Pengujian)
Sediakan panel kontrol mengambang (*floating widget*) di pojok kanan bawah layar yang dapat dibuka/tutup dengan elemen berikut:
1. **Mode Sistem (Untuk Pengujian SUS):** Switch antara `Mode Adaptif` dan `Mode Non-Adaptif (Standar)`.
2. **Opsi Adaptasi Mandiri (*Adaptable Controls*):**
   * Toggle **Kontras Tinggi** (`R01`)
   * Toggle **Huruf Besar** (`R02`)
   * Pilihan **Peran Pengunjung** (`Umum / Default`, `Calon Klien`, `Calon Mitra`) (`R05`)
3. **Kontrol Penolakan Adaptasi (User Autonomy):**
   * Tombol **"Gunakan Tampilan Standar"** (`Tolak Adaptasi`): Mengatur `adaptationRejected = true`, menyimpan pilihan ke `localStorage`, dan menyediakan tombol *"Aktifkan Kembali Adaptasi"*.
4. **Panel Inspeksi Konteks & Aturan (Untuk Black-Box Testing & Sidang):**
   * Menampilkan status 4 dimensi konteks secara *real-time*:
     * **Perangkat:** `Layar Sentuh` / `Non-Sentuh`
     * **Layar:** `{viewportWidth}px`
     * **Preferensi:** `Kontras`, `Huruf Besar`, `Reduced Motion`, `Peran`
     * **Pola Interaksi:** `Klik FAQ: {faqClickCount}x | Skor Layanan: {serviceInterestScore} | Skor Portofolio: {portfolioInterestScore}`
   * Menampilkan daftar lencana ID aturan yang sedang aktif (`R01â€“R08`) beserta tombol **"Reset Pola Interaksi"** untuk mempermudah pengujian ulang skenario *black-box*.

---

## 4. Kriteria Skenario Uji Black-Box (Wajib Terpenuhi)
* **Uji R01 (Preferensi):** Aktifkan *Kontras Tinggi* $\rightarrow$ Skema warna langsung berubah ke kontras tinggi.
* **Uji R02 (Preferensi):** Aktifkan *Huruf Besar* $\rightarrow$ Ukuran teks dan tombol membesar tanpa *horizontal overflow*.
* **Uji R03 (Preferensi):** Aktifkan *Reduced Motion* pada OS / Chrome DevTools $\rightarrow$ Animasi dan transisi CSS nonaktif otomatis.
* **Uji R04 (Jenis Perangkat):** Simulasikan perangkat layar sentuh di DevTools $\rightarrow$ Tinggi tombol dan jarak antar-item FAQ membesar.
* **Uji R05 (Preferensi):** Pilih peran *Calon Klien* lalu *Calon Mitra* $\rightarrow$ Urutan bagian di Home berubah sesuai peran.
* **Uji R06 (Ukuran Layar):** Buka pada lebar layar `375px` dengan peran `default` $\rightarrow$ Layanan & tombol kontak muncul di atas, portofolio diringkas.
* **Uji R07 (Pola Interaksi):** Klik minimal 2 item pertanyaan pada bagian FAQ $\rightarrow$ Pintasan konsultasi cepat WhatsApp otomatis muncul.
* **Uji R08 (Pola Interaksi):** Buka halaman `/portofolio` sebanyak 2 kali lalu kembali ke Home (`/`) dengan peran `default` $\rightarrow$ Bagian Portofolio otomatis diprioritaskan di urutan teratas setelah Hero.
* **Uji Konflik & Penolakan:** Pada kondisi R08 aktif (`portfolioInterestScore >= 2`), pilih peran *Calon Klien* (`R05`) $\rightarrow$ Layanan mengalahkan Portofolio (`R05` menang atas `R08`). Tekan *Gunakan Tampilan Standar* lalu *refresh* $\rightarrow$ Tampilan bertahan di mode standar.
