import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/src/components/Reveal';
import { PageInterestTracker } from '@/src/components/PageInterestTracker';
import { WA_LINK } from '@/src/lib/content';

export const metadata: Metadata = {
  title: 'Layanan',
};

const SERVICES = [
  {
    id: 'pembuatan-website',
    title: 'Pembuatan Website',
    description:
      'Kami menawarkan layanan lengkap dalam pembuatan situs web yang dirancang khusus sesuai dengan kebutuhan bisnis Anda. Tim kami akan bekerja sama dengan Anda untuk mengembangkan situs web yang menarik, fungsional, dan responsif.',
    image: '/pembuatan website.webp',
    imageAlt:
      'Mockup tampilan website responsif pada monitor desktop, laptop, tablet, dan smartphone',
  },
  {
    id: 'pengembangan-aplikasi-web',
    title: 'Pengembangan Aplikasi Web',
    description:
      'Dari aplikasi sederhana hingga solusi yang kompleks, kami dapat mengembangkan aplikasi web yang sesuai dengan tujuan bisnis Anda. Kami memperhatikan setiap detail dari konsep hingga implementasi untuk memastikan aplikasi web Anda mencapai hasil yang diinginkan.',
    image: '/pengembangan aplikasi web.webp',
    imageAlt: 'Tangkapan layar antarmuka aplikasi web bertema otomotif',
  },
  {
    id: 'pemasangan-server',
    title: 'Pemasangan Server',
    description:
      'Layanan Pemasangan Server Profesional kami menawarkan solusi menyeluruh untuk kebutuhan server bisnis Anda. Kami memahami bahwa setiap perusahaan memiliki kebutuhan unik, itulah mengapa tim ahli kami memberikan konsultasi mendalam untuk merekomendasikan solusi server yang paling sesuai. Dari perencanaan awal hingga implementasi dan implementasi dan pemeliharaan, kami menyediakan konfigurasi khusus, pemasangan perangkat keras dan perangkat lunak yang efisien, serta pengaturan keamanan dan backup. Percayakan pemasangan server Anda pada kami untuk memastikan kinerja optimal, skalabilitas, dan keamanan yang tangguh. Jadikan infrastruktur IT Anda sebagai kekuatan bisnis yang mendukung pertumbuhan berkelanjutan!',
    image: '/pemasangan server.webp',
    imageAlt: 'Instalasi kabel jaringan server berwarna biru-toska yang terpasang rapi pada rak server',
  },
];

const ORDER_STEPS = [
  { label: 'Konsultasi', image: '/hero.webp', imageAlt: 'Logo VAL TECH — Technology is Our Future' },
  { label: 'Proposal', image: '/hero.webp', imageAlt: 'Logo VAL TECH — Technology is Our Future' },
  { label: 'Work in Progress', image: '/hero.webp', imageAlt: 'Logo VAL TECH — Technology is Our Future' },
  { label: 'Feedback', image: '/hero.webp', imageAlt: 'Logo VAL TECH — Technology is Our Future' },
  { label: 'Finishing', image: '/hero.webp', imageAlt: 'Logo VAL TECH — Technology is Our Future' },
  {
    label: 'After Sales Support',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Tim bisnis menumpuk tangan bersama di atas meja sebagai simbol dukungan',
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white">
      <PageInterestTracker type="service" />
      {/* Section 1: Judul Halaman */}
      <Reveal>
        <header className="mx-auto w-full px-4 sm:px-6 lg:px-10 pb-10 pt-12 text-center">
          <h1 className="mb-1.5 text-lg font-bold text-[#E04F33] md:text-xl">Layanan Kami</h1>
          <p className="text-xs font-semibold text-[#1E293B] md:text-sm">
            Valtech menyediakan beberapa layanan untuk menunjang kebutuhan IT pada bisnis anda
          </p>
        </header>
      </Reveal>

      {/* Section 2: Daftar 3 Layanan Utama */}
      <div className="mx-auto w-full space-y-12 px-4 pb-12 sm:px-6 lg:px-10">
        {SERVICES.map((service, index) => (
          <Reveal key={service.id} delay={index * 60}>
            <article id={service.id} className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="mb-2 text-base font-bold text-[#E04F33]">{service.title}</h2>
                <p className="text-xs font-normal leading-relaxed text-[#334155] md:text-sm">{service.description}</p>
              </div>
              <div className="md:col-span-5">
                <div className="relative h-48 w-full overflow-hidden rounded-md md:h-52 lg:h-64">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Section 3: Banner CTA Biru */}
      <Reveal>
        <div className="mx-auto my-8 w-full px-4 sm:px-6 lg:px-10">
          <section className="grid grid-cols-1 items-center gap-6 rounded-xl bg-[#2B7AE4] p-6 shadow-md sm:p-8 md:grid-cols-12 md:p-10">
            <div className="md:col-span-4">
              <div className="flex items-center justify-center">
                <div className="flex h-28 w-full max-w-[260px] items-center justify-center rounded-lg bg-white p-4">
                  <div className="relative h-full w-full">
                    <Image
                      src="/hero.webp"
                      alt="Logo CV. VAL TECH — Technology is Our Future"
                      fill
                      className="object-contain"
                      sizes="260px"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-8 md:text-left">
              <h2 className="mb-4 text-xl font-bold text-white md:text-2xl">
                Tertarik untuk membuat Website bersama kami?
              </h2>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-cta="true"
                className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#22A559] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#1B8A49] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                Diskusi Via Whatsapp
              </a>
            </div>
          </section>
        </div>
      </Reveal>

      {/* Section 4: Alur Pemesanan */}
      <section className="mx-auto w-full px-4 sm:px-6 lg:px-10 pb-16 pt-10">
        <Reveal>
          <div className="text-center">
            <h2 className="mb-1 text-base font-bold text-[#E04F33] md:text-lg">Bagaimana Cara Pemesanannya?</h2>
            <p className="mb-8 text-xs font-semibold text-[#1E293B]">
              Bikin Website sesuai kebutuhan, cukup hubungi kami dan konsultasikan kebutuhan anda
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {ORDER_STEPS.map((step, index) => (
            <Reveal key={step.label} delay={(index % 3) * 100} className="h-full">
              <article className="order-step-card flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-100 bg-white text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                {index < 5 ? (
                  <>
                    <div className="flex h-40 items-center justify-center p-6">
                      <div className="relative h-full w-full">
                        <Image
                          src={step.image}
                          alt={step.imageAlt}
                          fill
                          className="object-contain"
                          sizes="(min-width: 768px) 30vw, (min-width: 640px) 45vw, 100vw"
                        />
                      </div>
                    </div>
                    <p className="pb-5 text-xs font-bold text-[#1E293B]">{step.label}</p>
                  </>
                ) : (
                  <>
                    <div className="relative h-40 w-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        className="h-40 w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="py-4 text-xs font-bold text-[#1E293B]">{step.label}</p>
                  </>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

