'use client';

import { useEffect, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';

type GridPreloaderProps = {
  mode: MotionMode;
};

type PreloaderPhase = 'grid' | 'checking' | 'mapping' | 'ready' | 'exiting' | 'complete';

const fullPhaseSchedule: Array<{ phase: PreloaderPhase; at: number }> = [
  { phase: 'checking', at: 350 },
  { phase: 'mapping', at: 900 },
  { phase: 'ready', at: 1500 },
  { phase: 'exiting', at: 2050 },
  { phase: 'complete', at: 2600 },
];

const reducedPhaseSchedule: Array<{ phase: PreloaderPhase; at: number }> = [
  { phase: 'ready', at: 0 },
  { phase: 'exiting', at: 320 },
  { phase: 'complete', at: 420 },
];

function phaseCopy(phase: PreloaderPhase) {
  if (phase === 'checking') return 'CHECKING BOUNDARIES';
  if (phase === 'mapping') return 'MAPPING SYSTEMS';
  if (phase === 'ready' || phase === 'exiting' || phase === 'complete') return 'INTERFACE READY';
  return 'GRID / 00';
}

export default function GridPreloader({ mode }: GridPreloaderProps) {
  const [phase, setPhase] = useState<PreloaderPhase>('complete');

  useEffect(() => {
    if (document.visibilityState !== 'visible') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fullCapable = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1100px)'
    ).matches;
    const reduced = prefersReduced || (!fullCapable && mode !== 'full');
    const schedule = reduced ? reducedPhaseSchedule : fullPhaseSchedule;
    const safetyTimeout = window.setTimeout(() => setPhase('complete'), reduced ? 520 : 3200);
    const timers = schedule.map(({ phase: nextPhase, at }) =>
      window.setTimeout(() => setPhase(nextPhase), at)
    );

    window.scrollTo(0, 0);
    setPhase(reduced ? 'ready' : 'grid');
    document.documentElement.dataset.preloaderPhase = reduced ? 'ready' : 'grid';
    document.documentElement.classList.add('preloader-scroll-lock');

    return () => {
      window.clearTimeout(safetyTimeout);
      timers.forEach((timer) => window.clearTimeout(timer));
      delete document.documentElement.dataset.preloaderPhase;
      document.documentElement.classList.remove('preloader-scroll-lock');
    };
  }, [mode]);

  useEffect(() => {
    if (phase === 'complete') {
      delete document.documentElement.dataset.preloaderPhase;
      document.documentElement.classList.remove('preloader-scroll-lock');
      return;
    }
    document.documentElement.dataset.preloaderPhase = phase;
    document.documentElement.classList.add('preloader-scroll-lock');
  }, [phase]);

  if (phase === 'complete') return null;

  const reduced = mode !== 'full';

  return (
    <div className={`grid-preloader is-${phase} ${reduced ? 'is-reduced' : ''}`} aria-hidden="true">
      <div className="grid-preloader__line" />
      <div className="grid-preloader__matrix">
        {Array.from({ length: 36 }).map((_, index) => (
          <span key={index} style={{ transitionDelay: `${index * 18}ms` }} />
        ))}
      </div>
      <div className="grid-preloader__copy">
        <p className="metadata text-signal">GRID / 00</p>
        <p className="metadata mt-2 text-foreground">{phaseCopy(phase)}</p>
        <p className="metadata mt-2 text-muted">SYSTEMS IN MOTION</p>
      </div>
      <div className="grid-preloader__circle">
        <p className="metadata">INTERFACE READY</p>
      </div>
    </div>
  );
}
