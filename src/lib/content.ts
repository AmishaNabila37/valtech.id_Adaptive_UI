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
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'artikel-1',
    title: 'Artikel 1',
    excerpt: 'Strategi konten digital untuk transformasi bisnis CV. Valtech Indonesia.',
    body: 'Artikel 1 membahas pentingnya strategi konten digital dalam transformasi bisnis, dari perencanaan, desain, pengembangan, hingga pemeliharaan website.',
  },
];
