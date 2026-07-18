'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, useState, type ReactNode } from 'react';
import { useMotionMode } from '@/hooks/useMotionMode';

declare global {
  interface Window {
    __portfolioChecks?: {
      logoLoopTicks?: number;
      logoLoopStarts?: number;
      logoLoopStops?: number;
      lenisInstances?: number;
    };
  }
}

function LenisPreloaderGate() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;
    window.__portfolioChecks = window.__portfolioChecks ?? {};
    window.__portfolioChecks.lenisInstances = 1;
    document.documentElement.dataset.lenisState = 'active';

    const sync = () => {
      const active = Boolean(document.documentElement.dataset.preloaderPhase);
      document.documentElement.classList.toggle('preloader-scroll-lock', active);

      if (active) {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true, force: true });
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-preloader-phase'],
    });

    sync();

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('preloader-scroll-lock');
      delete document.documentElement.dataset.lenisState;
      lenis.start();
    };
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { mode } = useMotionMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || mode !== 'full') return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        smoothWheel: true,
        lerp: 0.08,
        wheelMultiplier: 0.95,
        touchMultiplier: 1,
        syncTouch: false,
        anchors: {
          offset: -72,
          duration: 0.9,
        },
        autoRaf: true,
        prevent: (node) => node.hasAttribute('data-lenis-prevent'),
        stopInertiaOnNavigate: true,
      }}
    >
      <LenisPreloaderGate />
      {children}
    </ReactLenis>
  );
}
