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

function getMaskZone(x: number, y: number) {
  return document
    .elementsFromPoint(x, y)
    .map((element) =>
      element instanceof HTMLElement ? element.closest<HTMLElement>('[data-headline-mask]') : null
    )
    .find((element): element is HTMLElement => Boolean(element));
}

export default function CoordinateCursor({ mode }: CoordinateCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointRef = useRef({ x: -100, y: -100 });
  const activeMaskRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const labelNode = labelRef.current;
    if (!cursor || !labelNode || mode !== 'full') return undefined;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 900px)'
    );
    if (!finePointer.matches) return undefined;

    const clearMask = () => {
      if (activeMaskRef.current) activeMaskRef.current.dataset.maskActive = 'false';
      activeMaskRef.current = null;
    };

    const update = () => {
      frameRef.current = null;
      const { x, y } = pointRef.current;
      const target = document.elementFromPoint(x, y);
      const targetElement = target instanceof Element ? target : null;
      const interactive = targetElement?.closest<HTMLElement>('[data-cursor]');
      const maskZone = getMaskZone(x, y);
      const hide =
        !targetElement ||
        Boolean(targetElement.closest(hiddenSelector)) ||
        selectionActive() ||
        document.documentElement.dataset.routeTransition === 'active';

      const label = interactive?.dataset.cursor ?? '';
      const radius = maskZone
        ? Number(maskZone.dataset.maskRadius || motionThemes.system.maskRadius)
        : label
          ? 32
          : 3.5;
      const size = radius * 2;

      cursor.style.setProperty('--cursor-x', `${x}px`);
      cursor.style.setProperty('--cursor-y', `${y}px`);
      cursor.style.setProperty('--cursor-size', `${size}px`);
      cursor.dataset.cursorActive = label ? 'true' : 'false';
      cursor.dataset.cursorMask = maskZone ? 'true' : 'false';
      cursor.dataset.cursorHidden = hide ? 'true' : 'false';
      labelNode.textContent = maskZone ? '' : label;

      if (activeMaskRef.current && activeMaskRef.current !== maskZone) {
        activeMaskRef.current.dataset.maskActive = 'false';
      }

      if (maskZone && !hide) {
        const rect = maskZone.getBoundingClientRect();
        maskZone.style.setProperty('--mask-x', `${x - rect.left}px`);
        maskZone.style.setProperty('--mask-y', `${y - rect.top}px`);
        maskZone.style.setProperty('--mask-radius', `${radius}px`);
        maskZone.dataset.maskActive = 'true';
        activeMaskRef.current = maskZone;
      } else {
        clearMask();
      }
    };

    const schedule = (event: PointerEvent) => {
      pointRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    const hide = () => {
      cursor.dataset.cursorHidden = 'true';
      clearMask();
    };

    window.addEventListener('pointermove', schedule, { passive: true });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('selectionchange', hide);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener('pointermove', schedule);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('selectionchange', hide);
      clearMask();
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <div ref={cursorRef} className="coordinate-cursor" data-cursor-hidden="true" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
