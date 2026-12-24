import type { Metadata } from 'next';
import { landingMetadata } from '@/lib/landing-metadata';
import '../globals.css';

export const metadata: Metadata = landingMetadata('ru');

export default function RussianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
