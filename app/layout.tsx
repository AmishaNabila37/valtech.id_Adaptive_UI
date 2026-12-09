import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AdaptationControlBar } from '@/src/components/AdaptationControlBar';
import { Footer } from '@/src/components/Footer';
import Navbar from '@/src/components/Navbar';
import { PageTransition } from '@/src/components/PageTransition';
import { AdaptiveProvider } from '@/src/context/AdaptiveContext';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CV. Valtech Indonesia | Technology Is Our Future',
    template: '%s | CV. Valtech Indonesia',
  },
  icons: {
    icon: '/logo header.webp',
  },
  description:
    'Website profil perusahaan CV. Valtech Indonesia — transformasi digital dan pengembangan pengalaman digital.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <AdaptiveProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <AdaptationControlBar />
        </AdaptiveProvider>
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
