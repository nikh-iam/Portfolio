'use client';

import { useEffect, useState } from 'react';
import { PRELOADER_SESSION_KEY } from '@/lib/gridAnomaly';
import type { MotionMode } from '@/lib/gridAnomaly';

type GridPreloaderProps = {
  mode: MotionMode;
};

export default function GridPreloader({ mode }: GridPreloaderProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (mode !== 'full') return undefined;
    if (document.visibilityState !== 'visible') return undefined;

    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY)) return undefined;
    } catch {
      return undefined;
    }

    setVisible(true);

    let cancelled = false;
    const startedAt = performance.now();
    const minimumDuration = 1250;
    const maximumDuration = 2000;

    const heroReady = new Promise<void>((resolve) => {
      const image = document.querySelector<HTMLImageElement>('#hero img');
      if (!image || image.complete) {
        resolve();
        return;
      }
      image.addEventListener('load', () => resolve(), { once: true });
      image.addEventListener('error', () => resolve(), { once: true });
    });

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minimumDuration - elapsed);

      window.setTimeout(() => {
        if (cancelled) return;
        try {
          window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
        } catch {
          // Session storage is an optimization only.
        }
        setExiting(true);
        window.setTimeout(() => setVisible(false), 280);
      }, remaining);
    };

    Promise.race([
      heroReady,
      new Promise<void>((resolve) => window.setTimeout(resolve, maximumDuration)),
    ]).then(finish);

    return () => {
      cancelled = true;
    };
  }, [mode]);

  if (!visible) return null;

  return (
    <div className={`grid-preloader ${exiting ? 'is-exiting' : ''}`} aria-hidden="true">
      <div className="grid-preloader__line" />
      <div className="grid-preloader__matrix">
        {Array.from({ length: 36 }).map((_, index) => (
          <span key={index} style={{ transitionDelay: `${index * 18}ms` }} />
        ))}
      </div>
      <div className="grid-preloader__copy">
        <p className="metadata text-signal">GRID / 00</p>
        <p className="metadata mt-2 text-foreground">CHECKING BOUNDARIES</p>
        <p className="metadata mt-2 text-muted">MAPPING SYSTEMS</p>
      </div>
      <div className="grid-preloader__circle">
        <p className="metadata">INTERFACE READY</p>
      </div>
    </div>
  );
}
