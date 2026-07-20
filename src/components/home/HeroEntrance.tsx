'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type HeroEntranceProps = {
  children: ReactNode;
};

export default function HeroEntrance({ children }: HeroEntranceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) return undefined;

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    void import('@/lib/gsap').then(({ getGsap }) => {
      if (cancelled) return;
      const { gsap } = getGsap();
      context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo(
          '.hero-scene__portrait-frame',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.85 }
        )
        .fromTo(
          '.hero-scene__name-line',
          { yPercent: 115, opacity: 0.001 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.08 },
          0.12
        )
        .fromTo(
          '.hero-scene__role, .hero-scene__statement-wrap .signal-headline__line',
          { y: 22, opacity: 0.001 },
          { y: 0, opacity: 1, duration: 0.56, stagger: 0.045 },
          0.42
        )
        .fromTo(
          '.hero-scene__summary, .hero-scene__actions, .hero-scene__caption',
          { y: 14, opacity: 0.001 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 },
          0.72
        );
      }, root);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
