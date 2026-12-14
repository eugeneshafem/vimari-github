import type { Metadata, Viewport } from 'next';
import 'swiper/css';
import 'intl-tel-input/build/css/intlTelInput.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SiteScripts } from '@/components/layout/SiteScripts';
import { GooFilter } from '@/components/ui/GooFill';
import { fontPrimary, fontSecondary } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Мій обліковий запис | CALÉ', template: '%s | CALÉ' },
  description: 'Догляд, декоративна косметика та подарункові набори від офіційних постачальників.',
  icons: {
    icon: [
      { url: '/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicons/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicons/favicon.ico',
    apple: '/favicons/apple-touch-icon.png',
  },
  manifest: '/favicons/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

// Шапка и футер — одни на все страницы. Страница кабинета приходит в <main> (children).
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${fontPrimary.variable} ${fontSecondary.variable}`}>
      <body className="page-inner">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteScripts />
        <GooFilter />
      </body>
    </html>
  );
}
