import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/src/components/Reveal';
import { BLOG_POSTS } from '@/src/lib/content';

export const metadata: Metadata = {
  title: 'Blog',
};

export default function BlogPage() {
  return (
    <main className="bg-[var(--color-bg)]">
      <div className="mx-auto w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <Reveal>
          <header className="mb-8">
            <h1 className="text-xl font-bold text-[#E04F33] sm:text-2xl">Blog</h1>
            <p className="mt-2 text-sm text-slate-600">Artikel dan panduan seputar website dan teknologi digital.</p>
          </header>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {BLOG_POSTS.map((post, index) => (
            <Reveal key={post.slug} delay={index * 60} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgb(0,0,0,0.14)]">
                <div className="relative h-40 w-full">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-base font-bold leading-snug text-[#1E293B]">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex min-h-[48px] items-center gap-2 font-bold text-[#E04F33] transition-colors hover:text-[#B93B21]"
                  >
                    Baca artikel
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
