'use client';

import { useEffect, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';

type GridPreloaderProps = {
  mode: MotionMode;
};

type PreloaderPhase = 'grid' | 'checking' | 'mapping' | 'ready' | 'exiting' | 'complete';

const fullPhaseSchedule: Array<{ phase: PreloaderPhase; at: number }> = [
  { phase: 'checking', at: 300 },
  { phase: 'mapping', at: 850 },
  { phase: 'ready', at: 1450 },
  { phase: 'exiting', at: 1850 },
  { phase: 'complete', at: 2250 },
];

const reducedPhaseSchedule: Array<{ phase: PreloaderPhase; at: number }> = [
  { phase: 'ready', at: 0 },
  { phase: 'exiting', at: 260 },
  { phase: 'complete', at: 340 },
];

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
    const safetyTimeout = window.setTimeout(() => setPhase('complete'), reduced ? 480 : 2900);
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
      <div className="grid-preloader__panel">
        <div className="grid-preloader__head">
          <p className="metadata text-foreground">Nikhil / Systems Engineer</p>
          <span aria-hidden="true" />
        </div>
        <div>
          <p className="metadata text-signal">Grid initialization</p>
          <div className="grid-preloader__line" />
        </div>
        <ol className="grid-preloader__steps">
          <li>
            <span>01</span>
            <strong>Structure</strong>
          </li>
          <li>
            <span>02</span>
            <strong>Systems</strong>
          </li>
          <li>
            <span>03</span>
            <strong>Interface</strong>
          </li>
        </ol>
        <p className="grid-preloader__ready metadata">System ready</p>
      </div>
      <div className="grid-preloader__block" />
    </div>
  );
}
