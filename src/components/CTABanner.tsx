import { Reveal } from '@/src/components/Reveal';

interface CTABannerProps {
  title: string;
  accent?: string;
  primaryLabel: string;
  primaryHref: string;
}

export function CTABanner({ title, accent, primaryLabel, primaryHref }: CTABannerProps) {
  return (
    <section className="cta-glow w-full bg-[#0B1118] py-14 text-center">
      <Reveal className="relative z-10">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
          <h2 className="text-xl font-bold text-white md:text-2xl mb-6">
            {title}
            {accent ? (
              <>
                {' '}
                <span className="text-[#E04F33]">{accent}</span>
              </>
            ) : null}
          </h2>
          <div className="flex justify-center">
            <a
              href={primaryHref}
              className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#E04F33] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-lg shadow-[#E04F33]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-xl focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              {primaryLabel}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
