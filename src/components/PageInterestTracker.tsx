'use client';

import { useEffect } from 'react';
import { useAdaptive } from '@/src/context/AdaptiveContext';

export function PageInterestTracker({ type }: { type: 'service' | 'portfolio' }) {
  const { registerPortfolioInterest, registerServiceInterest } = useAdaptive();

  useEffect(() => {
    if (type === 'portfolio') registerPortfolioInterest();
    else registerServiceInterest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  return null;
}
