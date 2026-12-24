import type { Metadata } from 'next';
import { landingMetadata } from '@/lib/landing-metadata';
import '../globals.css';

export const metadata: Metadata = landingMetadata('en');

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
