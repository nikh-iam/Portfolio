'use client';

import { type ReactNode, useCallback, useRef } from 'react';
import { useMotionMode } from '@/hooks/useMotionMode';
import { motionThemes, type MotionTheme } from '@/lib/gridAnomaly';
import { cn } from '@/lib/utils';

type MaskedRevealProps = {
  children: ReactNode;
  message: string;
  className?: string;
  theme?: MotionTheme;
};

export default function MaskedReveal({
  children,
  message,
  className,
  theme = 'system',
}: MaskedRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frame = useRef<number | null>(null);
  const point = useRef({ x: 0, y: 0 });
  const { mode } = useMotionMode();

  const updateMask = useCallback(() => {
    frame.current = null;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mask-x', `${point.current.x - rect.left}px`);
    node.style.setProperty('--mask-y', `${point.current.y - rect.top}px`);
    node.style.setProperty('--mask-radius', `${motionThemes[theme].maskRadius}px`);
    node.dataset.maskActive = 'true';
  }, [theme]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (mode !== 'full' || event.pointerType !== 'mouse') return;
      point.current = { x: event.clientX, y: event.clientY };
      if (frame.current === null) {
        frame.current = window.requestAnimationFrame(updateMask);
      }
    },
    [mode, updateMask]
  );

  const handlePointerLeave = useCallback(() => {
    if (frame.current !== null) {
      window.cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    if (ref.current) ref.current.dataset.maskActive = 'false';
  }, []);

  return (
    <div
      ref={ref}
      className={cn('masked-reveal-zone', className)}
      data-cursor-mask="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="masked-reveal-visible">{children}</div>
      <p className="masked-reveal-hidden" aria-hidden="true">
        {message}
      </p>
      <p className="masked-reveal-mobile" aria-hidden="true">
        {message}
      </p>
    </div>
  );
}
