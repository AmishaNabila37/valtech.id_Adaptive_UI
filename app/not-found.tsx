import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan',
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-10">
      <h1 className="text-4xl font-extrabold text-[var(--color-text)] sm:text-5xl">404</h1>
      <p className="mt-4 text-lg text-[var(--color-text-secondary)]">Halaman yang Anda cari tidak ditemukan.</p>
      <a
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-[#E04F33] px-6 font-semibold text-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
      >
        Kembali ke Beranda
      </a>
    </main>
  );
}
