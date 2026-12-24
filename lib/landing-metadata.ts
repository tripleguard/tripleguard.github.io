import type { Metadata } from 'next';
import { copy, pages, type Language } from './landing-copy';

export function landingMetadata(lang: Language): Metadata {
  const t = copy[lang];
  return {
    metadataBase: new URL('https://agentvera.ru'),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: pages[lang],
      languages: { ru: '/', en: '/en/', 'x-default': '/' },
    },
    icons: { icon: '/vera.svg' },
    openGraph: {
      title: t.ogTitle,
      description: t.description,
      url: pages[lang],
      siteName: 'Vera',
      locale: lang === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: [lang === 'ru' ? 'en_US' : 'ru_RU'],
      type: 'website',
      images: [{ url: t.preview.src, width: t.preview.width, height: t.preview.height, alt: t.preview.alt }],
    },
  };
}
