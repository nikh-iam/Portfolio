'use client';

import { useEffect, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';

type CoordinateCursorProps = {
  mode: MotionMode;
};

const inputSelector = 'input, textarea, select, [contenteditable="true"]';

export default function CoordinateCursor({ mode }: CoordinateCursorProps) {
  const [state, setState] = useState({ x: -100, y: -100, label: '', active: false, hidden: true });

  useEffect(() => {
    if (mode !== 'full') {
      setState((current) => ({ ...current, hidden: true }));
      return undefined;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest<HTMLElement>('[data-cursor]');
      const overInput = target?.closest(inputSelector);
      const label = interactive?.dataset.cursor ?? '';

      setState({
        x: event.clientX,
        y: event.clientY,
        label,
        active: Boolean(label),
        hidden: Boolean(overInput),
      });
    };

    const handleLeave = () => setState((current) => ({ ...current, hidden: true }));
    const handleEnter = () => setState((current) => ({ ...current, hidden: false }));

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <div
      className={`coordinate-cursor ${state.active ? 'is-active' : ''} ${
        state.hidden ? 'is-hidden' : ''
      }`}
      style={{ transform: `translate3d(${state.x}px, ${state.y}px, 0)` }}
      aria-hidden="true"
    >
      <span />
      {state.label ? <em>{state.label}</em> : null}
    </div>
  );
}
