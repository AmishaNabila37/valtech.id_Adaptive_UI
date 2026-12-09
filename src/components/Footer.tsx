import Image from 'next/image';
import Link from 'next/link';

import { Reveal } from '@/src/components/Reveal';
import { EMAIL, FOOTER_ADDRESS, SERVICES, WA_LINK, WA_NUMBER } from '@/src/lib/content';

export function Footer() {
  return (
    <footer className="w-full border-t-4 border-[#E04F33] bg-[#0B1118] py-14 text-white">
      <Reveal className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-lg bg-white p-4">
            <Image
              src="/logo footer.webp"
              alt="CV. VAL TECH — TECHNOLOGY IS OUR FUTURE"
              fill
              className="object-contain transition-transform duration-500 group-hover:scale-105"
              sizes="144px"
            />
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Layanan Kami</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              {SERVICES.map((service) => (
                <li
                  key={service.id}
                  className="w-fit transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Blog</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <Link href="/blog/artikel-1" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-white">
                  Artikel 1
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Kontak</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>{FOOTER_ADDRESS}</li>
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  +{WA_NUMBER}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-white">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
