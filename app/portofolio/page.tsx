import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/src/components/Reveal';
import { PageInterestTracker } from '@/src/components/PageInterestTracker';
import { PROJECTS } from '@/src/lib/content';

export const metadata: Metadata = {
  title: 'Portofolio',
};

export default function PortfolioPage() {
  return (
    <main className="bg-[var(--color-bg)]">
      <PageInterestTracker type="portfolio" />
      <Reveal>
        <header className="pt-10 pb-8 text-center sm:pt-12">
          <h1 className="text-sm font-bold tracking-wider text-[#E04F33] mb-1">PORTOFOLIO</h1>
          <p className="mt-2 text-base font-bold text-slate-800 sm:text-lg">Daftar Proyek yang pernah kami kerjakan</p>
        </header>
      </Reveal>

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 pb-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 4) * 110}
            >
              <article className="group">
                <div className="relative h-44 w-full overflow-hidden border-b border-slate-200 sm:h-48 lg:h-56">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="py-3.5 text-center">
                  <h2 className="text-sm font-semibold text-[#E04F33] transition-colors duration-300 group-hover:text-[#B93B21]">
                    {project.title}
                  </h2>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
