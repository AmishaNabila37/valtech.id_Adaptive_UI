import type { Metadata } from 'next';
import Image from 'next/image';
import { FAQAccordion } from '@/src/components/FAQAccordion';
import { Reveal } from '@/src/components/Reveal';
import { EMAIL, HOURS, WA_LINK } from '@/src/lib/content';

export const metadata: Metadata = {
  title: 'Kontak',
};

export default function ContactPage() {
  return (
    <main className="bg-[var(--color-bg)]">
      <div className="mx-auto w-full px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="text-xs font-bold text-[#0F172A] mb-2">Butuh Bantuan?</p>
            <h1 className="text-lg md:text-xl font-bold leading-snug text-[#0F172A] mb-5">
              Kontak Kami untuk berkonsultasi mengenai kebutuhan website anda, atau jika anda menemukan kendala atau kesulitan.
            </h1>
            <p className="text-sm font-bold text-slate-800">Tim kami tersedia pada:</p>
            <p className="mt-1 text-base font-bold text-[#E04F33] mb-4">{HOURS}</p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#E04F33] px-5 py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#E04F33]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C53D23] hover:shadow-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              Hubungi Kami
            </a>
            <p className="mt-3 text-xs font-semibold text-slate-700">
              atau email di:{' '}
              <a href={`mailto:${EMAIL}`} className="text-[#E04F33] font-medium underline-offset-4 transition-colors hover:underline">
                {EMAIL}
              </a>
            </p>
          </Reveal>

          <Reveal delay={120} className="md:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/kontak.webp"
                alt="Ruang kantor / meeting modern Valtech Indonesia"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="42vw"
              />
            </div>
          </Reveal>
        </div>

        <Reveal>
          <section className="cta-glow my-14 rounded-xl bg-[#2B7AE4] p-6 sm:p-8 md:p-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="relative z-10 md:col-span-5">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/kontak.webp"
                  alt="Ruang kantor / meeting modern Valtech Indonesia"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="33vw"
                />
              </div>
            </div>
            <div className="relative z-10 md:col-span-7">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Tertarik untuk membuat Website bersama kami?</h2>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#22A559] px-5 py-2.5 text-center text-xs font-semibold text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                Diskusi Via Whatsapp
              </a>
            </div>
          </section>
        </Reveal>

        <section className="pb-16">
          <div className="w-full">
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
      </div>
    </main>
  );
}
