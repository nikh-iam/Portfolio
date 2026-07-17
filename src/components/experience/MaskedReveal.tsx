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
  const last = useRef({ x: 0, y: 0, t: 0 });
  const { mode } = useMotionMode();

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (mode !== 'full' || event.pointerType !== 'mouse') return;
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const now = performance.now();
      const distance = Math.hypot(event.clientX - last.current.x, event.clientY - last.current.y);
      const elapsed = Math.max(16, now - last.current.t);
      const velocity = Math.min(1, distance / elapsed / 1.4);
      const radius = motionThemes[theme].maskRadius + velocity * 28;

      node.style.setProperty('--mask-x', `${event.clientX - rect.left}px`);
      node.style.setProperty('--mask-y', `${event.clientY - rect.top}px`);
      node.style.setProperty('--mask-radius', `${radius}px`);
      node.dataset.maskActive = 'true';
      last.current = { x: event.clientX, y: event.clientY, t: now };
    },
    [mode, theme]
  );

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (mode !== 'full') return;
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const now = performance.now();
      const distance = Math.hypot(event.clientX - last.current.x, event.clientY - last.current.y);
      const elapsed = Math.max(16, now - last.current.t);
      const velocity = Math.min(1, distance / elapsed / 1.4);
      const radius = motionThemes[theme].maskRadius + velocity * 28;

      node.style.setProperty('--mask-x', `${event.clientX - rect.left}px`);
      node.style.setProperty('--mask-y', `${event.clientY - rect.top}px`);
      node.style.setProperty('--mask-radius', `${radius}px`);
      node.dataset.maskActive = 'true';
      last.current = { x: event.clientX, y: event.clientY, t: now };
    },
    [mode, theme]
  );

  const handlePointerLeave = useCallback(() => {
    if (ref.current) ref.current.dataset.maskActive = 'false';
  }, []);

  return (
    <div
      ref={ref}
      className={cn('masked-reveal-zone', className)}
      onPointerMove={handlePointerMove}
      onMouseMove={handleMouseMove}
      onPointerLeave={handlePointerLeave}
      onMouseLeave={handlePointerLeave}
    >
      <div className="relative z-[1]">{children}</div>
      <p className="masked-reveal-underlayer metadata" aria-hidden="true">
        {message}
      </p>
    </div>
  );
}
