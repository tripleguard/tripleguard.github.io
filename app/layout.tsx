import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Vera — локальный голосовой и текстовый AI-агент',
    template: '%s · Vera',
  },
  description:
    'Локальный голосовой и текстовый AI-агент для Windows с оффлайн-распознаванием речи, локальной LLM, памятью и системными инструментами.',
  metadataBase: new URL('https://agentvera.ru'),
  openGraph: {
    title: 'Vera — локальный голосовой и текстовый AI-агент',
    description: 'Слышит, помнит и действует. Ваши данные остаются под вашим контролем.',
    url: 'https://agentvera.ru',
    siteName: 'Vera',
    images: [{ url: '/vera-app.png', width: 1440, height: 840, alt: 'Интерфейс Vera' }],
    locale: 'ru_RU',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
