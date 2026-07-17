'use client';

import { useCallback, useEffect, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';

function canUseFullMotion() {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wideEnough = window.matchMedia('(min-width: 1100px)').matches;
  return !reduced && finePointer && wideEnough && document.visibilityState === 'visible';
}

function resolveMode(): MotionMode {
  if (typeof window === 'undefined') return 'reduced';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'reduced';
  return canUseFullMotion() ? 'full' : 'reduced';
}

export function useMotionMode() {
  const [mode, setMode] = useState<MotionMode>('reduced');

  const sync = useCallback(() => {
    setMode(resolveMode());
  }, []);

  useEffect(() => {
    sync();

    const mediaQueries = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(hover: hover) and (pointer: fine)'),
      window.matchMedia('(min-width: 1100px)'),
    ];

    mediaQueries.forEach((query) => query.addEventListener('change', sync));
    document.addEventListener('visibilitychange', sync);

    return () => {
      mediaQueries.forEach((query) => query.removeEventListener('change', sync));
      document.removeEventListener('visibilitychange', sync);
    };
  }, [sync]);

  useEffect(() => {
    document.documentElement.dataset.motionMode = mode;
  }, [mode]);

  return { mode };
}
