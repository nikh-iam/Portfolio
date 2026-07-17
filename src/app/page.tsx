import React from 'react';
import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import SelectedWork from '@/components/home/SelectedWork';
import EngineeringProfile from '@/components/home/EngineeringProfile';
import CapabilityMatrix from '@/components/home/CapabilityMatrix';
import SystemMap from '@/components/home/SystemMap';
import ExperienceTimeline from '@/components/home/ExperienceTimeline';
import Principles from '@/components/home/Principles';
import ContactSection from '@/components/home/ContactSection';
import StructuredData from '@/components/seo/StructuredData';
import { profile } from '@/data/profile';
import { absoluteUrl } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Nikhil A Mathew - Systems Software Engineer',
  description:
    'Portfolio of Nikhil A Mathew, focused on scalable backend systems, realtime workflows, cloud-native infrastructure, AI workflows, and immersive interfaces.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nikhil A Mathew - Systems Software Engineer',
    description:
      'Systems-focused software engineer building scalable digital platforms across backend infrastructure, realtime workflows, intelligent systems, and immersive UI.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nikhil A Mathew - Systems Software Engineer',
    description:
      'Systems-focused software engineer building scalable backend platforms, realtime workflows, and intelligent systems.',
    images: ['/assets/images/app_logo.png'],
  },
};

export default function HomePage() {
  const sameAs = profile.socialLinks.map((link) => link.href).filter(Boolean);

  return (
    <main id="main-content" data-motion-theme="system">
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              '@id': absoluteUrl('/#person'),
              name: profile.name,
              jobTitle: profile.role,
              email: profile.email ? `mailto:${profile.email}` : undefined,
              url: absoluteUrl('/'),
              sameAs,
              address: {
                '@type': 'PostalAddress',
                addressLocality: profile.location,
              },
            },
            {
              '@type': 'WebSite',
              '@id': absoluteUrl('/#website'),
              name: `${profile.name} Portfolio`,
              url: absoluteUrl('/'),
              author: { '@id': absoluteUrl('/#person') },
            },
            {
              '@type': 'ProfilePage',
              '@id': absoluteUrl('/#profile-page'),
              name: `${profile.name} Portfolio`,
              url: absoluteUrl('/'),
              about: { '@id': absoluteUrl('/#person') },
            },
          ],
        }}
      />
      <Hero />
      <SelectedWork />
      <EngineeringProfile />
      <CapabilityMatrix />
      <SystemMap />
      <ExperienceTimeline />
      <Principles />
      <ContactSection />
    </main>
  );
}
