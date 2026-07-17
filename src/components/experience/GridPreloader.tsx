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
    const minimumDuration = 1550;
    const maximumDuration = 2200;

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
          window.sessionStorage.setItem(PRELOADER_SESSION_KEY, 'true');
        } catch {
          // Session storage is an optimization only.
        }
        setExiting(true);
        window.setTimeout(() => setVisible(false), 320);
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
      <div className="grid-preloader__frame">
        <p className="metadata text-signal">System calibration</p>
        <div className="grid-preloader__matrix">
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index} style={{ transitionDelay: `${index * 34}ms` }} />
          ))}
        </div>
        <p className="metadata text-muted">Aligning coordinates / resolving hero plane</p>
      </div>
    </div>
  );
}
