import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/src/components/Reveal';

export const metadata: Metadata = {
  title: 'Artikel 1',
};

export default function ArticlePage() {
  return (
    <main className="bg-[var(--color-bg)] py-12 sm:py-16">
      <Reveal className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <article className="w-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10 lg:p-14">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E04F33]">Blog</p>
          <h1 className="mt-2 text-2xl font-bold text-[#1E293B] sm:text-3xl">Artikel 1</h1>
          <p className="mt-4 w-full text-base text-[#475569] sm:text-lg">
            Artikel 1 membahas pentingnya strategi konten digital dalam transformasi bisnis, dari perencanaan, desain,
            pengembangan, hingga pemeliharaan website.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded bg-[#E04F33] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#E04F33]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Kembali ke Beranda
          </Link>
        </article>
      </Reveal>
    </main>
  );
}
