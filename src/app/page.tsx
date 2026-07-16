import React from 'react';
import type { Metadata } from 'next';
import PortfolioTabs from './components/PortfolioTabs';
import type { PortfolioTabId } from '@/components/Header';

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

type HomePageProps = {
  searchParams?: Promise<{
    tab?: string | string[];
  }>;
};

const tabs: PortfolioTabId[] = ['home', 'works', 'skills', 'contact'];

function getInitialTab(tab?: string | string[]): PortfolioTabId {
  const value = Array.isArray(tab) ? tab[0] : tab;
  return value && tabs.includes(value as PortfolioTabId) ? (value as PortfolioTabId) : 'home';
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  return <PortfolioTabs initialTab={getInitialTab(params?.tab)} />;
}
