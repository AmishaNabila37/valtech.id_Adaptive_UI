import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/src/components/Reveal';
import { BLOG_POSTS } from '@/src/lib/content';

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  return { title: post?.title ?? 'Artikel tidak ditemukan' };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <main className="bg-[var(--color-bg)] py-12 sm:py-16">
      <Reveal className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <article className="w-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="relative h-56 w-full sm:h-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.imageAlt} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="p-6 sm:p-10 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E04F33]">Blog</p>
            <h1 className="mt-2 text-2xl font-bold text-[#1E293B] sm:text-3xl">{post.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{post.body}</p>
            <Link
              href="/blog"
              className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded bg-[#E04F33] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#E04F33]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              Kembali ke Blog
            </Link>
          </div>
        </article>
      </Reveal>
    </main>
  );
}
