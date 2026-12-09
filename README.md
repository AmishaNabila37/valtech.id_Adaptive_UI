# valtech.id — Adaptive UI

Website profil perusahaan **CV. Valtech Indonesia** (`valtech.id`) dengan **Context-Aware Adaptive UI** berbasis *Rule-Based Engine* (R01–R06).

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Cloudflare Pages (static export — `output: 'export'`)

## Mode Tampilan

1. **Mode Non-Adaptif (`standard`):** tampilan responsif standar tanpa mesin aturan adaptasi.
2. **Mode Adaptif (`adaptive`):** lapisan *Context-Aware Adaptive UI* berbasis IF-THEN di atas tampilan responsif dasar.

## Aturan Adaptasi (R01–R06)

| ID | Kondisi Pemicu (`IF`) | Komponen Terdampak | Aksi (`THEN`) | Prioritas |
| :--- | :--- | :--- | :--- | :--- |
| **R01** | `highContrast === true` | Skema warna global | Tema kontras tinggi (WCAG AAA) | Tinggi (1) |
| **R02** | `largeText === true` | Tipografi & tombol | Perbesar skala huruf (+20–25%) & target sentuh | Tinggi (1) |
| **R03** | `prefersReducedMotion === true` | Transisi & animasi | Matikan seluruh animasi/transisi CSS | Tinggi (1) |
| **R04** | `isTouchDevice === true` | Tombol, tautan, & item FAQ | Perbesar area sentuh (*touch target* minimal `48x48px`) | Sedang (2) |
| **R05** | `visitorRole !== 'default'` | Urutan bagian di Beranda | Susun ulang section sesuai peran (Calon Klien / Calon Mitra) | Sedang (2) |
| **R06** | `viewportWidth <= 480 && visitorRole === 'default'` | Tata letak Beranda | Tampilkan ringkasan layanan & aksi cepat | Rendah (3) |

## Kontrol Adaptasi

Panel floating di pojong kanan bawah menyediakan:

1. Toggle **Mode Adaptif / Non-Adaptif**.
2. Kontrol **Adaptable**: Switch Kontras Tinggi (R01), Switch Huruf Besar (R02), Selector Peran Pengunjung (R05).
3. Tombol **"Gunakan Tampilan Standar"** (*reject adaptation* → `adaptationRejected`).
4. Panel **Debug**: konteks terdeteksi & daftar aturan aktif (R01–R06).

## Cara Menjalankan

```bash
npm install
npm run dev
```

## Build & Deploy

Proyek ini menggunakan **static export** Next.js (`output: 'export'`) dan harus
di-deploy sebagai **Cloudflare Pages**, bukan Cloudflare Workers dengan
`npx wrangler deploy`.

Atur project Cloudflare Pages dengan:

- **Framework preset:** Next.js (Static HTML Export) atau None
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Root directory:** `/`

Hapus custom deploy command `npx wrangler deploy` jika saat ini diatur di
project. Perintah tersebut mencoba mengemas aplikasi sebagai Worker melalui
OpenNext, padahal hasil build proyek ini adalah static export. Setelah
mengubah pengaturan, jalankan deployment baru.

Untuk memeriksa hasil build secara lokal:

```bash
npm run build
```

Build menghasilkan output statis di direktori `out/`, yang dipublikasikan oleh
Cloudflare Pages.
