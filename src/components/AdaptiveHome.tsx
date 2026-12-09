'use client';

import Image from 'next/image';
import { Fragment } from 'react';
import Link from 'next/link';
import { useAdaptive } from '@/src/context/AdaptiveContext';
import { Logo } from '@/src/components/Logo';
import { CTABanner } from '@/src/components/CTABanner';
import { FAQAccordion } from '@/src/components/FAQAccordion';
import { Reveal } from '@/src/components/Reveal';
import { PROJECTS, SERVICES, WA_LINK } from '@/src/lib/content';
import { getHomeSectionOrder, isRuleActive, type HomeSectionKey } from '@/src/lib/rules';

function Hero() {
  return (
    <section className="hero-glow bg-[var(--color-bg)] py-12 sm:py-16">
      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-7">
            <p className="anim-up text-[#E04F33] text-xs font-semibold mb-2">Selamat Datang di VAL TECH</p>
            <h1 className="anim-up text-2xl font-bold leading-tight text-[#1E293B] mb-4 sm:text-3xl lg:text-4xl 2xl:text-5xl" style={{ animationDelay: '90ms' }}>
              Wujudkan Transformasi Digital Bisnis Anda Bersama Kami
            </h1>
            <p className="anim-up max-w-4xl text-sm leading-relaxed text-[#475569] mb-6 lg:text-base" style={{ animationDelay: '180ms' }}>
              Layanan lengkap dalam pembuatan situs web, mulai dari perencanaan, desain, pengembangan, hingga pemeliharaan, dengan dukungan tim ahli
              yang profesional dan berpengalaman untuk memaksimalkan potensi digital bisnis Anda.
            </p>
            <Link
              href="/kontak"
              className="anim-up inline-flex min-h-[48px] items-center justify-center rounded bg-[#E04F33] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#E04F33]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              style={{ animationDelay: '270ms' }}
            >
              Hubungi Kami
            </Link>
          </div>

          <div className="anim-fade md:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="float-slow group relative mx-auto flex h-56 max-w-[360px] justify-center rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-500 hover:shadow-[0_18px_50px_rgb(0,0,0,0.14)] sm:h-72 sm:p-8 lg:h-80">
              <Logo
                src="/hero.webp"
                alt="CV. VAL TECH â€” TECHNOLOGY IS OUR FUTURE"
                fill
                className="object-contain transition duration-700 group-hover:scale-[1.03]"
                sizes="33vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ onCardClick }: { onCardClick?: () => void }) {
  return (
    <section className="bg-[var(--color-bg)] py-12">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div>
            <p className="text-[#E04F33] text-xs font-bold tracking-wider">LAYANAN</p>
            <p className="mt-2 text-sm font-semibold text-slate-800 mb-8">Kami menawarkan layanan yang membantu perkembangan bisnis Anda.</p>
          </div>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 110} className="h-full">
              <article
                onClick={onCardClick}
                className="group h-full cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E04F33]/30 hover:shadow-xl"
              >
                <div className="relative h-44 w-full overflow-hidden sm:h-52 lg:h-64 2xl:h-80">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="33vw"
                  />
                </div>
                <div className="bg-white py-4 px-3 text-center">
                  <h3 className="text-sm font-semibold text-[#E04F33]">{service.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickActions() {
  return (
    <section className="bg-[var(--color-bg)] py-8">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#E04F33]">Layanan Ringkas</h2>
        </Reveal>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 90} className="h-full">
              <div className="ui-card h-full p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#E04F33]/40 hover:shadow-md">
                <h3 className="text-sm font-bold text-[var(--color-text)]">{service.title}</h3>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#16A34A] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#16A34A]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              Diskusi Via WhatsApp
            </a>
            <Link
              href="/kontak"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#E04F33] px-6 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#E04F33]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              Hubungi Kami
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Portfolio({ compact = false, onCardClick }: { compact?: boolean; onCardClick?: () => void }) {
  if (compact) {
    return (
      <section className="bg-[var(--color-bg)] py-14">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div>
              <p className="text-[#E04F33] text-xs font-bold tracking-wider">PORTOFOLIO</p>
              <p className="mt-2 text-sm font-semibold text-slate-800 mb-8">Daftar Project yang pernah kami kerjakan</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.title} delay={(index % 4) * 90} className="h-full">
                <div className="ui-card group flex h-full flex-col gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E04F33]/40 hover:shadow-lg">
                  <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg border border-[var(--color-border)] sm:h-40">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#E04F33]">{project.category}</p>
                    <h3 className="mt-1 font-bold text-[var(--color-text)]">{project.title}</h3>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{project.result}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--color-bg)] py-14">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div>
            <p className="text-[#E04F33] text-xs font-bold tracking-wider">PORTOFOLIO</p>
            <p className="mt-2 text-sm font-semibold text-slate-800 mb-8">Daftar Project yang pernah kami kerjakan</p>
          </div>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 4) * 110}
            >
              <article className="group cursor-pointer" onClick={onCardClick}>
                <div className="relative h-44 w-full overflow-hidden border-b border-slate-200 sm:h-48 lg:h-56 2xl:h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="py-3.5 text-center">
                  <h3 className="text-sm font-semibold text-[#E04F33] transition-colors duration-300 group-hover:text-[#B93B21]">
                    {project.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-[var(--color-bg)] py-14">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div>
            <p className="text-[#E04F33] text-xs font-bold tracking-wider">FREQUENTLY ASKED QUESTION</p>
            <p className="mt-2 text-sm font-semibold text-slate-800 mb-6">
              temukan pertanyaan-pertanyaan yang umum ditanyakan dalam proses pembuatan website
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="mt-8">
          <FAQAccordion />
        </Reveal>
      </div>
    </section>
  );
}

export default function AdaptiveHome() {
  const { prefs, activeRules, isAdaptiveMode, registerPortfolioInterest, registerServiceInterest } = useAdaptive();
  const role = isAdaptiveMode ? prefs.visitorRole : 'default';
  const scores = isAdaptiveMode
    ? { portfolioInterestScore: prefs.portfolioInterestScore, serviceInterestScore: prefs.serviceInterestScore }
    : undefined;
  const order = getHomeSectionOrder(role, scores);
  const isR06 = isAdaptiveMode && isRuleActive(activeRules, 'R06');

  const renderSection = (key: HomeSectionKey) => {
    switch (key) {
      case 'hero':
        return <Hero key="hero" />;
      case 'services':
        return isR06 ? <QuickActions key="services" /> : <Services key="services" onCardClick={registerServiceInterest} />;
      case 'cta-1':
        return (
          <CTABanner
            key="cta-1"
            title="Bingung Mulai Dari Mana?"
            accent="Konsultasikan Saja"
            primaryLabel="Hubungi Kami"
            primaryHref="/kontak"
          />
        );
      case 'portfolio':
        return <Portfolio key="portfolio" compact={isR06} onCardClick={registerPortfolioInterest} />;
      case 'cta-2':
        return (
          <CTABanner key="cta-2" title="Siap Bangun Website mu?" primaryLabel="Hubungi Kami" primaryHref="/kontak" />
        );
      case 'faq':
        return <Faq key="faq" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {order.map((key) => (
        <Fragment key={key}>{renderSection(key)}</Fragment>
      ))}
    </div>
  );
}

