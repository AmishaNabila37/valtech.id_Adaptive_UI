'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Logo } from '@/src/components/Logo';
import { NAV_LINKS } from '@/src/lib/content';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const navLinkClass = (href: string) =>
    `nav-link relative rounded-lg px-2 py-2 text-sm font-medium transition-colors duration-200 lg:px-3 lg:text-[0.9375rem] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
      isActive(href) ? 'font-semibold text-[#E04F33]' : 'text-[#334155] hover:text-[#E04F33]'
    }`;

  const linkClass = (href: string) =>
    `block rounded-lg px-3 py-2 text-base font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
      isActive(href) ? 'bg-[#E04F33]/10 text-[#E04F33]' : 'text-[#334155] hover:bg-[#E04F33]/5 hover:text-[#E04F33]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-[#E04F33] bg-[var(--color-bg)] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_-12px_rgba(13,19,26,0.28)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[80px] w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        >
          <Logo
            src="/logo header.webp"
            alt="CV. VAL TECH — TECHNOLOGY IS OUR FUTURE"
            width={220}
            height={48}
            priority
            className="h-10 w-auto object-contain transition duration-300 group-hover:scale-105 sm:h-12"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-xs font-extrabold tracking-wide text-[var(--color-text)] sm:text-sm">CV. VAL TECH</span>
            <span className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)] sm:block">
              TECHNOLOGY IS OUR FUTURE
            </span>
          </span>
        </Link>

        <div className="hidden md:flex md:items-center">
          <nav aria-label="Navigasi utama">
            <ul className="flex items-center gap-3 lg:gap-6 xl:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={navLinkClass(link.href)} data-active={isActive(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-text)] transition-colors duration-200 hover:border-[#E04F33] hover:text-[#E04F33] md:hidden focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        >
          {open ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open ? (
        <div className="drawer border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 pb-4 pt-2 sm:px-6 md:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
