'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  InteractiveGridPattern,
  portfolioGridPatternProps,
} from '@/components/ui/interactive-grid-pattern';
import { SITE_CONFIG } from '@/config/site';

const PROGRESS_INTERVAL_MS = 150;
const COMPLETE_HOLD_MS = 520;
const FADE_REMOVE_MS = 1120;
const HELLOS = [
  'Hello',
  'Bonjour',
  'Hola',
  'Ciao',
  'Namaskaram',
  'Namaste',
  'Vanakkam',
  'Konnichiwa',
  'Annyeong',
  'Ni Hao',
  'Marhaba',
  'Privet',
  'Ola',
  'Hallo',
  'Hej',
];

export default function GridPreloader() {
  const pathname = usePathname();
  const initialPathnameRef = useRef(pathname);
  const [visible, setVisible] = useState(
    () => SITE_CONFIG.enablePreloader && !pathname.startsWith('/analytics')
  );
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [helloIndex, setHelloIndex] = useState(0);

  const currentHello = useMemo(() => HELLOS[helloIndex % HELLOS.length], [helloIndex]);

  useEffect(() => {
    if (!SITE_CONFIG.enablePreloader || initialPathnameRef.current.startsWith('/analytics')) {
      setVisible(false);
      return;
    }

    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    let current = 0;
    const progressTimer = window.setInterval(() => {
      current += Math.floor(Math.random() * 2) + 5;

      if (current >= 100) {
        current = 100;
        window.clearInterval(progressTimer);
        window.setTimeout(() => setFadeOut(true), COMPLETE_HOLD_MS);
        window.setTimeout(() => {
          setVisible(false);
        }, FADE_REMOVE_MS);
      }

      setProgress(current);
    }, PROGRESS_INTERVAL_MS);

    const helloTimer = window.setInterval(() => {
      setHelloIndex((prev) => prev + 1);
    }, 200);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(helloTimer);
    };
  }, [visible]);

  if (!SITE_CONFIG.enablePreloader || !visible || pathname.startsWith('/analytics')) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-hidden bg-[var(--background)]"
      style={{
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-100">
        <InteractiveGridPattern {...portfolioGridPatternProps} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,color-mix(in_srgb,var(--background)_20%,transparent)_45%,color-mix(in_srgb,var(--background)_92%,black)_100%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1
          key={currentHello}
          className="animate-in fade-in text-center text-5xl font-semibold tracking-tight duration-200 md:text-7xl"
          style={{
            color: 'var(--preloader-foreground)',
            textShadow: '0 0 30px var(--button-glow)',
          }}
        >
          {currentHello}
        </h1>
      </div>
      <div className="absolute bottom-12 left-1/2 flex w-[320px] -translate-x-1/2 flex-col items-center gap-4">
        <div className="w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--preloader-foreground)_12%,transparent)]">
          <div
            className="h-[3px] rounded-full bg-[var(--preloader-foreground)] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex w-full items-center justify-between text-xs uppercase tracking-[0.35em] text-[color-mix(in_srgb,var(--preloader-foreground)_70%,transparent)]">
          <span>Loading Grids</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
