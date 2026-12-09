export const WA_NUMBER = '6281256406605';
export const WA_LINK = 'https://wa.me/6281256406605';
export const EMAIL = 'valtechindonesia@gmail.com';
export const ADDRESS = 'Palm Hills, Balikpapan, Kalimantan Timur';
export const FOOTER_ADDRESS = 'Palm Hills , Balikpapan';
export const HOURS = 'SENIN - JUMAT pukul 09:00 - 16:00 (WITA)';

export const COMPANY_NAME = 'CV. VALTECH INDONESIA';
export const COMPANY_TAGLINE = 'TECHNOLOGY IS OUR FUTURE';
export const LOGO_TEXT = 'CV. VAL TECH — TECHNOLOGY IS OUR FUTURE';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Portofolio', href: '/portofolio' },
  { label: 'Layanan', href: '/layanan' },
  { label: 'Blog', href: '/blog' },
  { label: 'Hubungi Kami', href: '/kontak' },
];

export interface Service {
  id: string;
  title: string;
  description: string;
  includes: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: 'website',
    title: 'Pembuatan Website',
    description:
      'Pembuatan situs web kustom yang menarik, fungsional, dan responsif sesuai kebutuhan bisnis.',
    includes: ['Perencanaan & strategi konten', 'Desain UI/UX', 'Pengembangan & integrasi', 'Testing & pelaporan'],
    image: '/pembuatan website.webp',
  },
  {
    id: 'app',
    title: 'Pengembangan Aplikasi Web',
    description:
      'Pengembangan aplikasi web dari skala sederhana hingga kompleks yang selaras dengan tujuan bisnis.',
    includes: ['Arsitektur & skalabilitas', 'Pengembangan fitur', 'Database & API', 'Pengujian & iterasi'],
    image: '/pengembangan aplikasi web.webp',
  },
  {
    id: 'server',
    title: 'Pemasangan Server',
    description:
      'Konsultasi infrastruktur, konfigurasi khusus, pemasangan perangkat keras/lunak server, hingga pengaturan keamanan dan backup.',
    includes: ['Konsultasi infrastruktur', 'Konfigurasi & pemasangan', 'Keamanan & backup', 'Dukungan berkelanjutan'],
    image: '/pemasangan server.webp',
  },
];

export interface Project {
  image: string;
  category: string;
  title: string;
  description: string;
  result: string;
}

export const PROJECTS: Project[] = [
  {
    image: '/website PMB ITK.webp',
    category: 'Website Institusi',
    title: 'Website PMB ITK',
    description: 'Sistem penerimaan online untuk Program Magister Bisnis ITK.',
    result: 'Pendaftaran online meningkat 3x lipat.',
  },
  {
    image: '/website E-Learning Inbeta.webp',
    category: 'E-Learning',
    title: 'Website E-Learning Inbeta',
    description: 'Platform pembelajaran online dengan fitur simulasi dan assessment.',
    result: 'Kapasitas belajar 2.000+ siswa aktif.',
  },
  {
    image: '/website PMB Inbeta.webp',
    category: 'Portal PMB',
    title: 'Website PMB Inbeta',
    description: 'Portal pendaftaran calon mahasiswa baru.',
    result: 'Proses seleksi berjalan digital penuh.',
  },
  {
    image: '/website Inbeta.webp',
    category: 'Website Perusahaan',
    title: 'Website Inbeta',
    description: 'Website perusahaan pengembang software lokal.',
    result: 'Lead generation online yang terukur.',
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: '1. Layan VAL TECH',
    answer:
      'layanan profesional yang bertujuan untuk menciptakan dan mengembangkan situs web sesuai dengan kebutuhan dan preferensi Anda. Tim kami ahli dalam merancang, membangun, dan mengoptimalkan situs web agar sesuai dengan visi bisnis dan target audiens Anda.',
  },
  {
    question: '2. Apakah saya perlu memiliki pengalaman teknis untuk menggunakan jasa pembuatan website?',
    answer:
      'Tidak perlu. Seluruh tahapan perencanaan, desain, pengembangan, dan pengiriman dilakukan oleh tim teknis kami.',
  },
  {
    question: '3. Berapa lama waktu yang dibutuhkan untuk membuat sebuah website?',
    answer:
      'Estimasi menyesuaikan kompleksitas proyek, mulai dari 4 minggu untuk landing page sederhana hingga 12+ minggu untuk aplikasi web enterprise.',
  },
  {
    question: '4. Bagaimana dengan desain website?',
    answer:
      'Desain dibuat kustom sesuai kebutuhan dan preferensi brand, dengan proses desain konsep, revisi, dan approval bersama klien sebelum pengembangan.',
  },
  {
    question: '5. Berapa biaya pembuatan website?',
    answer:
      'Biaya ditawarkan dalam tahap proposal setelah konsultasi, dengan pilihan paket dasar, standar, hingga premium sesuai kebutuhan.',
  },
  {
    question: '6. Apakah saya mendapatkan dukungan teknis setelah website selesai dibuat?',
    answer:
      'Ya, tersedia paket after sales support berupa maintenance, update, dan dukungan teknis pasca-rilis.',
  },
  {
    question: '7. Bagaimana saya bisa memulai proses pembuatan website dengan tim Anda?',
    answer:
      'Mulailah dengan konsultasi gratis melalui halaman Kontak atau WhatsApp, lalu ikuti alur konsultasi, proposal, pengembangan, hingga delivery.',
  },
  {
    question: '8. Bagaimana dengan keamanan situs web?',
    answer:
      'Website dikembangkan dengan keamanan dasar (HTTPS, validasi input, keamanan form) serta disarankan instalasi SSL dan backup berkala.',
  },
  {
    question: '9. Apakah saya memiliki hak kepemilikan penuh atas situs web setelah pembuatannya?',
    answer:
      'Ya. Seluruh hak kekayaan intelektual dan kepemilikan atas website yang dikembangkan sepenuhnya pada klien.',
  },
];

export const ORDER_STEPS = [
  'Konsultasi',
  'Proposal',
  'Work in Progress',
  'Feedback',
  'Finishing',
  'After Sales Support',
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  imageAlt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'artikel-1',
    title: 'Strategi Konten Digital untuk Bisnis',
    excerpt: 'Strategi konten digital untuk transformasi bisnis CV. Valtech Indonesia.',
    body: 'Konten yang terencana membantu bisnis menjelaskan layanan dan membangun kepercayaan pelanggan. Mulailah dengan memahami kebutuhan audiens, menentukan tujuan setiap halaman, lalu susun informasi yang mudah dipindai dan diperbarui.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Buku catatan dan alat tulis untuk merencanakan konten digital bisnis',
  },
  {
    slug: 'artikel-2',
    title: 'Mengapa Website Responsif Itu Penting?',
    excerpt: 'Kenali manfaat pengalaman website yang nyaman di ponsel, tablet, dan desktop.',
    body: 'Pengunjung mengakses website dari beragam ukuran layar. Tata letak responsif menjaga teks tetap terbaca, tombol mudah digunakan, dan informasi penting tetap mudah ditemukan tanpa harus memperbesar layar.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Ponsel pintar sebagai salah satu perangkat untuk mengakses website responsif',
  },
  {
    slug: 'artikel-3',
    title: 'Persiapan Sebelum Membuat Website',
    excerpt: 'Hal-hal yang sebaiknya disiapkan agar proses pembuatan website lebih terarah.',
    body: 'Sebelum memulai, tentukan tujuan website, siapa pengunjung utamanya, serta tindakan yang ingin mereka lakukan. Siapkan juga identitas brand, materi konten, dan contoh referensi agar tim dapat menyusun kebutuhan dan estimasi dengan lebih jelas.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Tim berdiskusi dan merencanakan kebutuhan website',
  },
  {
    slug: 'artikel-4',
    title: 'Kebiasaan Dasar Menjaga Keamanan Website',
    excerpt: 'Langkah sederhana untuk membantu menjaga website tetap aman dan terawat.',
    body: 'Gunakan kata sandi yang kuat, perbarui CMS dan plugin secara berkala, aktifkan HTTPS, serta simpan backup rutin. Tinjau juga akses pengguna agar hanya pihak yang memerlukan yang dapat mengelola website.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Ilustrasi gembok digital untuk keamanan website',
  },
  {
    slug: 'artikel-5',
    title: 'Memilih Fitur yang Tepat untuk Aplikasi Web',
    excerpt: 'Prioritaskan fitur berdasarkan kebutuhan pengguna dan tujuan bisnis.',
    body: 'Daftar fitur yang panjang belum tentu membuat aplikasi lebih bermanfaat. Mulai dari alur utama pengguna, pilih fitur yang mendukung tujuan tersebut, lalu evaluasi bersama pengguna sebelum memperluas fungsi aplikasi.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Dashboard aplikasi web dengan grafik dan visualisasi data',
  },
  {
    slug: 'artikel-6',
    title: 'Cara Mempercepat Waktu Muat Website',
    excerpt: 'Kenali beberapa langkah praktis untuk membuat website terasa lebih cepat.',
    body: 'Website yang cepat membantu pengunjung menemukan informasi tanpa menunggu lama. Optimalkan ukuran gambar, kurangi skrip yang tidak diperlukan, aktifkan caching, dan pilih hosting yang sesuai dengan kebutuhan. Pantau performa secara berkala agar perbaikan tetap terarah.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Layar laptop menampilkan analitik performa website',
  },
  {
    slug: 'artikel-7',
    title: 'Pentingnya Backup Data Secara Berkala',
    excerpt: 'Backup rutin membantu bisnis memulihkan data saat terjadi kendala.',
    body: 'Gangguan perangkat, kesalahan pembaruan, atau insiden keamanan dapat membuat data tidak tersedia. Buat jadwal backup otomatis, simpan salinan di lokasi terpisah, dan uji proses pemulihan agar cadangan benar-benar dapat digunakan saat dibutuhkan.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Visualisasi jaringan dan penyimpanan data digital',
  },
  {
    slug: 'artikel-8',
    title: 'Mengenal Desain UI/UX yang Berpusat pada Pengguna',
    excerpt: 'Rancang pengalaman digital yang mudah dipahami dan nyaman digunakan.',
    body: 'Desain yang baik berangkat dari kebutuhan pengguna. Pelajari kebiasaan dan tujuan mereka, susun alur yang sederhana, gunakan label yang jelas, lalu uji rancangan dengan pengguna. Masukan dari pengujian membantu menemukan bagian yang membingungkan sebelum produk diluncurkan.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Contoh rancangan antarmuka aplikasi pada layar',
  },
  {
    slug: 'artikel-9',
    title: 'Memilih Hosting untuk Kebutuhan Website',
    excerpt: 'Sesuaikan layanan hosting dengan kapasitas dan rencana pertumbuhan bisnis.',
    body: 'Pertimbangkan jenis website, perkiraan jumlah pengunjung, kapasitas penyimpanan, dukungan teknis, dan ketersediaan layanan. Untuk proyek yang berkembang, pastikan penyedia hosting menawarkan opsi peningkatan kapasitas tanpa migrasi yang menyulitkan.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Rak server untuk mendukung layanan website',
  },
  {
    slug: 'artikel-10',
    title: 'Memulai Transformasi Digital untuk Bisnis',
    excerpt: 'Mulai perubahan digital dari proses bisnis yang paling membutuhkan.',
    body: 'Transformasi digital tidak harus dimulai dengan perubahan besar sekaligus. Petakan proses yang paling menyita waktu, tentukan hasil yang ingin dicapai, lalu pilih solusi digital yang sesuai. Evaluasi dampaknya bersama tim dan kembangkan langkah berikutnya berdasarkan hasil yang terukur.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Ruang kerja tim untuk merencanakan pengembangan bisnis digital',
  },
];
