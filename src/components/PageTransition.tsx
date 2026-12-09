'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/**
 * Memberi animasi masuk halus setiap kali berpindah halaman.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
