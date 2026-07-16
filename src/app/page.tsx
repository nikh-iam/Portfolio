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

export const metadata: Metadata = {
  title: 'Nikhil A Mathew - Systems Software Engineer',
  description:
    'Portfolio of Nikhil A Mathew, focused on scalable backend systems, realtime workflows, cloud-native infrastructure, AI workflows, and immersive interfaces.',
  openGraph: {
    title: 'Nikhil A Mathew - Systems Software Engineer',
    description:
      'Systems-focused software engineer building scalable digital platforms across backend infrastructure, realtime workflows, intelligent systems, and immersive UI.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <main>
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
