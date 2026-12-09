import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/src/components/Reveal';
import { LOGO_TEXT } from '@/src/lib/content';

export const metadata: Metadata = {
  title: 'Blog',
};

export default function BlogPage() {
  return (
    <main className="bg-[var(--color-bg)]">
      <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-16 sm:px-6 lg:px-10">
        <Reveal className="w-full">
          <div className="group w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgb(0,0,0,0.14)]">
            <div className="w-full px-6 py-10 text-center sm:px-10 sm:py-14">
              <p className="text-lg font-extrabold tracking-wide text-[#0D131A] sm:text-2xl lg:text-3xl">
                {LOGO_TEXT}
              </p>
            </div>
            <div className="flex items-center justify-center border-t border-slate-200 px-6 py-6 sm:px-10">
              <Link
                href="/blog/artikel-1"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg px-3 text-base font-bold text-[#E04F33] transition-colors hover:text-[#B93B21] sm:text-lg"
              >
                Artikel 1
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
