import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import '../styles/tailwind.css';
import { SettingsProvider } from '@/components/SettingsProvider';
import FloatingMusicButton from '@/components/FloatingMusicButton';
import MobileScrollChrome from '@/components/MobileScrollChrome';
import ReportBugButton from '@/components/ReportBugButton';
import GridPreloader from './components/GridPreloader';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Nikhil A Mathew - Systems Software Engineer',
  description:
    'Portfolio of Nikhil A Mathew, focused on scalable backend systems, realtime workflows, cloud-native infrastructure, AI workflows, and immersive product interfaces.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head suppressHydrationWarning />
      <body className={dmSans.className} suppressHydrationWarning>
        <SettingsProvider>
          <MobileScrollChrome />
          <GridPreloader />
          {children}
          <ReportBugButton />
          <FloatingMusicButton />
        </SettingsProvider>
      </body>
    </html>
  );
}
