// Шрифты CALÉ через next/font: файлы самохостятся, без подмены и рывка (CLS).
// Montserrat — основной (Google), RF Dewi Expanded — заголовки и меню (локальные файлы в app/fonts).
import { Montserrat } from 'next/font/google';
import localFont from 'next/font/local';

export const fontPrimary = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-primary',
  display: 'swap',
});

export const fontSecondary = localFont({
  src: [
    { path: '../app/fonts/RFDewiExpanded-Light.woff2', weight: '300', style: 'normal' },
    { path: '../app/fonts/RFDewiExpanded-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../app/fonts/RFDewiExpanded-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-secondary',
  display: 'swap',
});
