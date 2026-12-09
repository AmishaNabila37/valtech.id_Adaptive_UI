import type { Metadata } from 'next';
import AdaptiveHome from '@/src/components/AdaptiveHome';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return <AdaptiveHome />;
}
