'use client';

import Image from 'next/image';
import { useAdaptive } from '@/src/context/AdaptiveContext';
import type { ImageProps } from 'next/image';

type LogoProps = Omit<ImageProps, 'src'> & { src: string };

export function Logo({ src, alt, className = '', ...props }: LogoProps) {
  const { prefs, isAdaptiveMode } = useAdaptive();
  const isHighContrast = isAdaptiveMode && prefs.highContrast;

  const classes = [`adaptive-logo`, isHighContrast ? 'grayscale hover:grayscale-0' : '', className]
    .filter(Boolean)
    .join(' ');

  return <Image src={src} alt={alt} {...props} className={classes} />;
}
