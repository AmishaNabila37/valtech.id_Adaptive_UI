'use client';

import { Logo } from '@/src/components/Logo';

import { EMAIL, FOOTER_ADDRESS, SERVICES, WA_LINK, WA_NUMBER } from '@/src/lib/content';

type FooterIconName = 'website' | 'app' | 'server' | 'location' | 'phone' | 'email';

const serviceIcons: Record<(typeof SERVICES)[number]['id'], FooterIconName> = {
  website: 'website',
  app: 'app',
  server: 'server',
};

function FooterIcon({ name }: { name: FooterIconName }) {
  const iconProps = {
    'aria-hidden': true as const,
    className: 'h-5 w-5 shrink-0',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  };

  switch (name) {
    case 'website':
      return (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8m-4-4v4M3 9h18" />
        </svg>
      );
    case 'app':
      return (
        <svg {...iconProps}>
          <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" />
        </svg>
      );
    case 'server':
      return (
        <svg {...iconProps}>
          <rect x="3" y="3" width="18" height="8" rx="2" />
          <rect x="3" y="13" width="18" height="8" rx="2" />
          <path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6" />
        </svg>
      );
    case 'location':
      return (
        <svg {...iconProps}>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...iconProps}>
          <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-8-8l3-2-2-5Z" />
        </svg>
      );
    case 'email':
      return (
        <svg {...iconProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="w-full border-t-4 border-[#E04F33] bg-[#0B1118] py-14 text-white">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-lg bg-white p-4">
            <Logo
              src="/logo footer.webp"
              alt="CV. VAL TECH — TECHNOLOGY IS OUR FUTURE"
              width={256}
              height={64}
              className="h-60 w-auto object-contain transition duration-500 group-hover:scale-105"
            />
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Layanan Kami</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              {SERVICES.map((service) => {
                const icon = serviceIcons[service.id];

                return (
                  <li key={service.id} className="flex items-center gap-3">
                    <span className="text-[#E04F33]">
                      <FooterIcon name={icon} />
                    </span>
                    <span>{service.title}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Kontak</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li className="flex items-center gap-3">
                <span className="text-[#E04F33]">
                  <FooterIcon name="location" />
                </span>
                <span>{FOOTER_ADDRESS}</span>
              </li>
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                >
                  <span className="text-[#E04F33]">
                    <FooterIcon name="phone" />
                  </span>
                  +{WA_NUMBER}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                  <span className="text-[#E04F33]">
                    <FooterIcon name="email" />
                  </span>
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
