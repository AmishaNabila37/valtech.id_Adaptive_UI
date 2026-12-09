import type { Metadata } from 'next';
import AdaptiveHome from '@/src/components/AdaptiveHome';

export const metadata: Metadata = {
  title: {
    absolute: 'Valtech.id',
  },
};

export default function HomePage() {
  return <AdaptiveHome />;
}
