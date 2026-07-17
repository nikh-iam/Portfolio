'use client';

import { useEffect, useRef } from 'react';
import { motionThemes, type MotionMode } from '@/lib/gridAnomaly';

type MaskCoordinatorProps = {
  mode: MotionMode;
};

export default function MaskCoordinator({ mode }: MaskCoordinatorProps) {
  const activeRef = useRef<HTMLElement | null>(null);
  const lastRef = useRef({ x: 0, y: 0, t: 0 });

  useEffect(() => {
    if (mode !== 'full') {
      if (activeRef.current) activeRef.current.dataset.maskActive = 'false';
      return undefined;
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const zone = document
        .elementsFromPoint(event.clientX, event.clientY)
        .map((element) =>
          element instanceof HTMLElement
            ? element.closest<HTMLElement>('.masked-reveal-zone')
            : null
        )
        .find(Boolean);

      if (!(zone instanceof HTMLElement)) {
        if (activeRef.current) activeRef.current.dataset.maskActive = 'false';
        activeRef.current = null;
        return;
      }

      const rect = zone.getBoundingClientRect();
      const now = performance.now();
      const distance = Math.hypot(
        event.clientX - lastRef.current.x,
        event.clientY - lastRef.current.y
      );
      const elapsed = Math.max(16, now - lastRef.current.t);
      const velocity = Math.min(1, distance / elapsed / 1.4);
      const theme = document.querySelector('main')?.getAttribute('data-motion-theme') ?? 'system';
      const radius =
        motionThemes[
          theme === 'clinical' || theme === 'signal' || theme === 'inference' || theme === 'archive'
            ? theme
            : 'system'
        ].maskRadius +
        velocity * 28;

      if (activeRef.current && activeRef.current !== zone) {
        activeRef.current.dataset.maskActive = 'false';
      }

      zone.style.setProperty('--mask-x', `${event.clientX - rect.left}px`);
      zone.style.setProperty('--mask-y', `${event.clientY - rect.top}px`);
      zone.style.setProperty('--mask-radius', `${radius}px`);
      zone.dataset.maskActive = 'true';
      activeRef.current = zone;
      lastRef.current = { x: event.clientX, y: event.clientY, t: now };
    };

    const clear = () => {
      if (activeRef.current) activeRef.current.dataset.maskActive = 'false';
      activeRef.current = null;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', clear);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', clear);
    };
  }, [mode]);

  return null;
}
