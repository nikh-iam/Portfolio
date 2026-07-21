'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, useState, type ReactNode } from 'react';
import { useMotionMode } from '@/hooks/useMotionMode';
import { getGsap } from '@/lib/gsap';

function LenisRuntimeMarker() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;
    const { gsap, ScrollTrigger } = getGsap();

    const updateScrollTrigger = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', updateScrollTrigger);
    gsap.ticker.add(tick);
    document.documentElement.dataset.lenisState = 'active';
    lenis.start();

    return () => {
      lenis.off('scroll', updateScrollTrigger);
      gsap.ticker.remove(tick);
      delete document.documentElement.dataset.lenisState;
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
        autoRaf: false,
        prevent: (node) => node.hasAttribute('data-lenis-prevent'),
        stopInertiaOnNavigate: true,
      }}
    >
      <LenisRuntimeMarker />
      {children}
    </ReactLenis>
  );
}
