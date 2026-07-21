import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../styles/tailwind.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import SiteGrain from '@/components/layout/SiteGrain';
import ExperienceLayer from '@/components/experience/ExperienceLayer';
import GsapProvider from '@/components/motion/GsapProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { getSiteUrl } from '@/lib/env';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Nikhil A Mathew - Systems Software Engineer',
  description:
    'Portfolio of Nikhil A Mathew, focused on scalable backend systems, realtime workflows, cloud-native infrastructure, AI workflows, and immersive product interfaces.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <GsapProvider>
          <SmoothScrollProvider>
            <div className="site-shell">
              <div className="structural-grid" aria-hidden="true" />
              <SiteHeader />
              {children}
              <SiteFooter />
              <SiteGrain />
              <ExperienceLayer />
            </div>
          </SmoothScrollProvider>
        </GsapProvider>
      </body>
    </html>
  );
}
