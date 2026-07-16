'use client';

import React, { useEffect, useRef } from 'react';
import { usePortfolioSettings } from '@/components/SettingsProvider';

export const portfolioGridPatternProps = {
  width: 50,
  height: 50,
  squares: [28, 18] as [number, number],
  className: '',
};

export function InteractiveGridPattern({
  width = 50,
  height = 50,
  squares = [48, 30],
  className = '',
  ...props
}: {
  width?: number;
  height?: number;
  squares?: [number, number];
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { autoGrid } = usePortfolioSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !autoGrid) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = canvas.clientWidth;
    let h = canvas.clientHeight;
    const DPR = Math.max(1, window.devicePixelRatio || 1);

    const cols = squares[0];
    const rows = squares[1];
    const gridCount = Math.min(cols, rows);
    let cellSize = 0;
    let gridWidth = 0;
    let gridHeight = 0;
    let offsetX = 0;
    let offsetY = 0;
    let staticBuffer: HTMLCanvasElement | null = null;
    let hoverColor = 'rgba(255,255,255,1)';
    let raf: number | null = null;
    let lastFrame = performance.now();
    const minFrameTime = 1000 / 30;
    const trailLifetime = 520;
    const maxTrails = 12;
    const trails: Array<{ x: number; y: number; t: number }> = [];

    const updateMetrics = () => {
      cellSize = Math.min(w / gridCount, h / gridCount);
      gridWidth = cellSize * gridCount;
      gridHeight = cellSize * gridCount;
      offsetX = (w - gridWidth) / 2;
      offsetY = (h - gridHeight) / 2;
    };

    const drawStaticGrid = () => {
      if (!staticBuffer) {
        staticBuffer = document.createElement('canvas');
      }
      staticBuffer.width = Math.floor(w * DPR);
      staticBuffer.height = Math.floor(h * DPR);
      const staticCtx = staticBuffer.getContext('2d');
      if (!staticCtx) return;
      staticCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
      staticCtx.clearRect(0, 0, w, h);

      const gradient = staticCtx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        Math.min(w, h) * 0.08,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.9
      );
      gradient.addColorStop(0, 'rgba(255,107,107,0.06)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      staticCtx.fillStyle = gradient;
      staticCtx.fillRect(0, 0, w, h);

      staticCtx.strokeStyle = 'rgba(255,107,107,0.06)';
      staticCtx.lineWidth = 1;
      for (let i = 0; i <= gridCount; i += 1) {
        const x = offsetX + i * cellSize + 0.5;
        staticCtx.beginPath();
        staticCtx.moveTo(x, offsetY);
        staticCtx.lineTo(x, offsetY + gridHeight);
        staticCtx.stroke();
      }
      for (let j = 0; j <= gridCount; j += 1) {
        const y = offsetY + j * cellSize + 0.5;
        staticCtx.beginPath();
        staticCtx.moveTo(offsetX, y);
        staticCtx.lineTo(offsetX + gridWidth, y);
        staticCtx.stroke();
      }
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      updateMetrics();
      hoverColor =
        getComputedStyle(canvas).getPropertyValue('--cursor-hover').trim() ||
        getComputedStyle(canvas).getPropertyValue('--primary').trim() ||
        'rgba(255,255,255,1)';
      drawStaticGrid();
      if (staticBuffer) {
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(staticBuffer, 0, 0);
      }
    };

    const drawTrailSquares = () => {
      const now = performance.now();
      trails.forEach((p, idx) => {
        const age = (now - p.t) / trailLifetime;
        const alpha = Math.max(0, 1 - age) * (1 - idx * 0.06);
        const relativeX = p.x - offsetX;
        const relativeY = p.y - offsetY;
        const gridCol = Math.min(Math.max(Math.floor(relativeX / cellSize), 0), gridCount - 1);
        const gridRow = Math.min(Math.max(Math.floor(relativeY / cellSize), 0), gridCount - 1);
        const gx = offsetX + gridCol * cellSize + cellSize / 2;
        const gy = offsetY + gridRow * cellSize + cellSize / 2;
        const size = Math.max(8, Math.min(cellSize * 0.9, cellSize - 2));
        const half = size / 2;

        ctx.strokeStyle = hoverColor;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(1, Math.min(3, cellSize * 0.08));
        ctx.strokeRect(gx - half, gy - half, size, size);
        ctx.globalAlpha = 1;
      });
    };

    function render(time: number) {
      if (document.hidden) {
        raf = window.requestAnimationFrame(render);
        return;
      }
      if (time - lastFrame < minFrameTime) {
        raf = window.requestAnimationFrame(render);
        return;
      }
      lastFrame = time;

      const now = performance.now();
      const activeTrails = trails.filter((p) => now - p.t < trailLifetime);
      trails.length = 0;
      trails.push(...activeTrails);

      if (!trails.length) {
        raf = null;
        if (staticBuffer) {
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(staticBuffer, 0, 0);
        }
        return;
      }

      ctx.clearRect(0, 0, w, h);
      if (staticBuffer) {
        ctx.drawImage(staticBuffer, 0, 0);
      }
      drawTrailSquares();
      raf = window.requestAnimationFrame(render);
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > w || y > h) return;

      trails.push({ x, y, t: performance.now() });
      if (trails.length > maxTrails) trails.splice(0, trails.length - maxTrails);
      if (raf === null) {
        raf = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (raf !== null) window.cancelAnimationFrame(raf);
    };
  }, [autoGrid, squares]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      {...props}
    />
  );
}
