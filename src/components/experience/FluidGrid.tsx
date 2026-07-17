'use client';

import { useEffect, useRef } from 'react';
import { motionThemes, type MotionMode, type MotionTheme } from '@/lib/gridAnomaly';

type FluidGridProps = {
  mode: MotionMode;
};

export default function FluidGrid({ mode }: FluidGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const scrollRef = useRef({ y: 0, velocity: 0, last: 0 });
  const settleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || mode !== 'full') return undefined;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return undefined;

    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
    if (!media.matches) return undefined;

    const getTheme = (): MotionTheme => {
      const value = document.querySelector('main')?.getAttribute('data-motion-theme');
      return value === 'clinical' ||
        value === 'signal' ||
        value === 'inference' ||
        value === 'archive'
        ? value
        : 'system';
    };

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.ceil(window.innerWidth * dpr);
      canvas.height = Math.ceil(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const draw = () => {
      frameRef.current = null;
      if (document.visibilityState !== 'visible') return;

      const theme = motionThemes[getTheme()];
      const gap = window.innerWidth >= 1200 ? 96 : 72;
      const maxShift = 12 * theme.gridResponse;
      const { x, y, active } = pointerRef.current;
      const scrollStretch = Math.max(-8, Math.min(8, scrollRef.current.velocity * 0.08));

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.strokeStyle = 'rgba(241, 240, 236, 0.18)';
      context.lineWidth = 1;

      for (let column = 0; column <= window.innerWidth + gap; column += gap) {
        context.beginPath();
        for (let row = 0; row <= window.innerHeight + 20; row += 28) {
          const distance = active ? Math.hypot(column - x, row - y) : 9999;
          const falloff = Math.max(0, 1 - distance / 260);
          const bend = falloff * maxShift;
          const px = column + (column < x ? -bend : bend);
          const py = row + scrollStretch * falloff;
          if (row === 0) {
            context.moveTo(px, py);
          } else {
            context.lineTo(px, py);
          }
        }
        context.stroke();
      }

      for (let row = 0; row <= window.innerHeight + gap; row += gap) {
        context.beginPath();
        for (let column = 0; column <= window.innerWidth + 20; column += 28) {
          const distance = active ? Math.hypot(column - x, row - y) : 9999;
          const falloff = Math.max(0, 1 - distance / 260);
          const bend = falloff * maxShift;
          const px = column;
          const py = row + (row < y ? -bend : bend) + scrollStretch * falloff;
          if (column === 0) {
            context.moveTo(px, py);
          } else {
            context.lineTo(px, py);
          }
        }
        context.stroke();
      }

      scrollRef.current.velocity *= 0.72;
      settleRef.current += 1;

      if (
        pointerRef.current.active &&
        (Math.abs(scrollRef.current.velocity) > 0.5 || settleRef.current < 18)
      ) {
        frameRef.current = window.requestAnimationFrame(draw);
      }
    };

    function schedule() {
      settleRef.current = 0;
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(draw);
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
      schedule();
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      schedule();
    };

    const handleScroll = () => {
      const now = performance.now();
      const nextY = window.scrollY;
      const elapsed = Math.max(16, now - scrollRef.current.last);
      scrollRef.current.velocity = (nextY - scrollRef.current.y) / elapsed;
      scrollRef.current.y = nextY;
      scrollRef.current.last = now;
      schedule();
    };

    const handleVisibility = () => {
      if (document.visibilityState !== 'visible' && frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return <canvas ref={canvasRef} className="fluid-grid-canvas" aria-hidden="true" />;
}
