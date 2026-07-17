'use client';

import { useEffect, useRef } from 'react';
import { motionThemes, type MotionMode, type MotionTheme } from '@/lib/gridAnomaly';
import { getFieldBend } from '@/lib/fieldResponse';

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

    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1100px)');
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

    const setReady = (ready: boolean) => {
      document.documentElement.dataset.fluidGridReady = ready ? 'true' : 'false';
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
      if (
        document.visibilityState !== 'visible' ||
        document.documentElement.dataset.routeTransition === 'active'
      ) {
        return;
      }

      const theme = motionThemes[getTheme()];
      const pagePadding =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-padding')) ||
        24;
      const columns = window.innerWidth >= 1200 ? 12 : window.innerWidth >= 768 ? 8 : 4;
      const columnGap = (window.innerWidth - pagePadding * 2) / columns;
      const rowGap = 128;
      const localRadius = Math.min(220, Math.max(160, columnGap * 1.85));
      const maxShift = Math.min(7, 6 * theme.gridResponse);
      const { x, y, active } = pointerRef.current;
      const scrollOpacity = Math.max(
        0.28,
        Math.min(0.5, 0.38 + Math.abs(scrollRef.current.velocity) * 0.18)
      );

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.strokeStyle = `rgba(241, 240, 236, ${scrollOpacity})`;
      context.lineWidth = 1;

      for (
        let column = pagePadding;
        column <= window.innerWidth - pagePadding + 1;
        column += columnGap
      ) {
        context.beginPath();
        for (let row = 0; row <= window.innerHeight + 20; row += 28) {
          const distance = active ? Math.hypot(column - x, row - y) : 9999;
          const bend = active
            ? getFieldBend({ point: x, origin: column, radius: localRadius, maxShift })
            : 0;
          const px = column + (distance < localRadius ? bend : 0);
          const py = row;
          if (row === 0) {
            context.moveTo(px, py);
          } else {
            context.lineTo(px, py);
          }
        }
        context.stroke();
      }

      for (let row = 0; row <= window.innerHeight + rowGap; row += rowGap) {
        context.beginPath();
        for (let column = 0; column <= window.innerWidth + 20; column += 28) {
          const distance = active ? Math.hypot(column - x, row - y) : 9999;
          const bend = active
            ? getFieldBend({ point: y, origin: row, radius: localRadius, maxShift })
            : 0;
          const px = column;
          const py = row + (distance < localRadius ? bend : 0);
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
        (Math.abs(scrollRef.current.velocity) > 0.35 || settleRef.current < 12)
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

    setReady(true);
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      setReady(false);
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
