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

function LenisRuntimeMarker() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;
    window.__portfolioChecks = window.__portfolioChecks ?? {};
    window.__portfolioChecks.lenisInstances = 1;
    document.documentElement.dataset.lenisState = 'active';
    lenis.start();

    return () => {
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
      <LenisRuntimeMarker />
      {children}
    </ReactLenis>
  );
}
