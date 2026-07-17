'use client';

import { useEffect, useRef } from 'react';
import { motionThemes, type MotionMode } from '@/lib/gridAnomaly';

type CoordinateCursorProps = {
  mode: MotionMode;
};

const hiddenSelector = 'input, textarea, select, [contenteditable="true"]';

function selectionActive() {
  const selection = window.getSelection();
  return Boolean(selection && selection.type === 'Range' && selection.toString().length > 0);
}

export default function CoordinateCursor({ mode }: CoordinateCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const labelNode = labelRef.current;
    if (!cursor || !labelNode || mode !== 'full') return undefined;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 900px)'
    );
    if (!finePointer.matches) return undefined;

    const update = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest<HTMLElement>('[data-cursor]');
      const maskZone = target?.closest<HTMLElement>('[data-cursor-mask="true"]');
      const hide =
        !target ||
        Boolean(target.closest(hiddenSelector)) ||
        selectionActive() ||
        document.documentElement.dataset.routeTransition === 'active';

      const label = interactive?.dataset.cursor ?? '';
      const maskRadius = motionThemes.system.maskRadius;
      const size = maskZone ? maskRadius * 2 : label ? 64 : 7;

      cursor.style.setProperty('--cursor-x', `${event.clientX}px`);
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`);
      cursor.style.setProperty('--cursor-size', `${size}px`);
      cursor.dataset.cursorActive = label ? 'true' : 'false';
      cursor.dataset.cursorMask = maskZone ? 'true' : 'false';
      cursor.dataset.cursorHidden = hide ? 'true' : 'false';
      labelNode.textContent = maskZone ? '' : label;
    };

    const hide = () => {
      cursor.dataset.cursorHidden = 'true';
    };

    const show = () => {
      if (!selectionActive()) cursor.dataset.cursorHidden = 'false';
    };

    window.addEventListener('pointermove', update, { passive: true });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);
    document.addEventListener('selectionchange', hide);

    return () => {
      window.removeEventListener('pointermove', update);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      document.removeEventListener('selectionchange', hide);
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <div ref={cursorRef} className="coordinate-cursor" data-cursor-hidden="true" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
