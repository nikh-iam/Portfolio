'use client';

import { useCallback, useEffect, useState } from 'react';
import { MOTION_MODE_STORAGE_KEY, type MotionMode } from '@/lib/gridAnomaly';

function canUseFullMotion() {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wideEnough = window.matchMedia('(min-width: 900px)').matches;
  return !reduced && finePointer && wideEnough && document.visibilityState === 'visible';
}

function resolveMode(preference: MotionMode | null): MotionMode {
  if (preference === 'static') return 'static';
  if (preference === 'reduced') return 'reduced';
  if (preference === 'full' && canUseFullMotion()) return 'full';
  return canUseFullMotion() ? 'full' : 'reduced';
}

function readPreference(): MotionMode | null {
  try {
    const value = window.localStorage.getItem(MOTION_MODE_STORAGE_KEY);
    return value === 'full' || value === 'reduced' || value === 'static' ? value : null;
  } catch {
    return null;
  }
}

export function useMotionMode() {
  const [preference, setPreferenceState] = useState<MotionMode | null>(null);
  const [mode, setMode] = useState<MotionMode>('reduced');

  const sync = useCallback(() => {
    const nextPreference = readPreference();
    setPreferenceState(nextPreference);
    setMode(resolveMode(nextPreference));
  }, []);

  useEffect(() => {
    sync();

    const mediaQueries = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(hover: hover) and (pointer: fine)'),
      window.matchMedia('(min-width: 900px)'),
    ];

    const update = () => sync();
    mediaQueries.forEach((query) => query.addEventListener('change', update));
    window.addEventListener('storage', update);
    window.addEventListener('grid-anomaly-motion-mode', update);
    document.addEventListener('visibilitychange', update);

    return () => {
      mediaQueries.forEach((query) => query.removeEventListener('change', update));
      window.removeEventListener('storage', update);
      window.removeEventListener('grid-anomaly-motion-mode', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [sync]);

  useEffect(() => {
    document.documentElement.dataset.motionMode = mode;
  }, [mode]);

  const setPreference = useCallback((nextMode: MotionMode) => {
    try {
      window.localStorage.setItem(MOTION_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage failures; the active session can still update.
    }
    setPreferenceState(nextMode);
    setMode(resolveMode(nextMode));
    window.dispatchEvent(new CustomEvent('grid-anomaly-motion-mode'));
  }, []);

  return { mode, preference, setPreference };
}
