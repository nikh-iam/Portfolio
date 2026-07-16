'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePortfolioSettings } from '@/components/SettingsProvider';

const stars = [
  { x: 8, y: 18, size: 1, delay: 0.1 },
  { x: 14, y: 72, size: 1.4, delay: 1.4 },
  { x: 22, y: 36, size: 1.2, delay: 2.1 },
  { x: 31, y: 12, size: 1, delay: 0.7 },
  { x: 42, y: 82, size: 1.5, delay: 1.9 },
  { x: 53, y: 28, size: 1.1, delay: 0.3 },
  { x: 63, y: 64, size: 1.3, delay: 2.5 },
  { x: 71, y: 16, size: 1, delay: 1.1 },
  { x: 82, y: 78, size: 1.4, delay: 0.5 },
  { x: 91, y: 42, size: 1.1, delay: 1.8 },
  { x: 96, y: 24, size: 1.5, delay: 2.8 },
  { x: 37, y: 51, size: 1, delay: 3.1 },
];

const warpStars = Array.from({ length: 48 }, (_, index) => {
  const seed = index + 1;
  const angle = ((seed * 137.508) % 360) * (Math.PI / 180);
  const startRadius = 4 + ((seed * 13) % 26);
  const distance = 58 + ((seed * 29) % 62);
  const originX = 45 + ((seed * 11) % 20);
  const originY = 38 + ((seed * 17) % 24);

  return {
    originX: Math.round((originX + Math.cos(angle) * startRadius * 0.16) * 1000) / 1000,
    originY: Math.round((originY + Math.sin(angle) * startRadius * 0.1) * 1000) / 1000,
    x: Math.round((Math.cos(angle) * distance) * 1000) / 1000,
    y: Math.round((Math.sin(angle) * distance * 0.68) * 1000) / 1000,
    size: Math.round((1 + ((seed * 7) % 18) / 10) * 1000) / 1000,
    delay: Math.round((-((seed * 0.19) % 4.8)) * 1000) / 1000,
    duration: Math.round((3.4 + ((seed * 11) % 34) / 10) * 1000) / 1000,
  };
});

type ShootingStar = {
  id: number;
  top: number;
  left: number;
  travelX: number;
  travelY: number;
  angle: number;
  length: number;
  duration: number;
};

function createShootingStar(id: number): ShootingStar {
  const fromLeft = Math.random() > 0.42;
  const top = 4 + Math.random() * 54;
  const left = fromLeft ? -12 - Math.random() * 10 : 84 + Math.random() * 14;
  const travelX = fromLeft ? 78 + Math.random() * 34 : -(78 + Math.random() * 34);
  const travelY = 18 + Math.random() * 34;

  return {
    id,
    top,
    left,
    travelX,
    travelY,
    angle: Math.atan2(travelY, travelX) * (180 / Math.PI),
    length: 120 + Math.random() * 180,
    duration: 1.15 + Math.random() * 0.9,
  };
}

export default function UniverseBackdrop() {
  const { autoGrid, musicOn } = usePortfolioSettings();
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);
  const shootingStarIdRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!autoGrid) {
      setShootingStars([]);
      return undefined;
    }

    let timeoutId = 0;
    const removalTimeouts: number[] = [];
    setShootingStars([]);

    const scheduleNextStar = () => {
        // increase gap between shooting stars to reduce frequency
        const gap = 2600 + Math.random() * (musicOn ? 3600 : 7200);

      timeoutId = window.setTimeout(() => {
        const nextStar = createShootingStar(shootingStarIdRef.current);
        shootingStarIdRef.current += 1;
        setShootingStars((current) => [...current.slice(-3), nextStar]);
        const removalTimeout = window.setTimeout(
          () => {
            setShootingStars((current) => current.filter((star) => star.id !== nextStar.id));
          },
          nextStar.duration * 1000 + 180
        );
        removalTimeouts.push(removalTimeout);
        scheduleNextStar();
      }, gap);
    };

    scheduleNextStar();

    return () => {
      window.clearTimeout(timeoutId);
      removalTimeouts.forEach((removalTimeout) => window.clearTimeout(removalTimeout));
    };
  }, [autoGrid, musicOn]);

  // Canvas rendering for stars & warp effects (client-side only)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    const DPR = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * DPR);
      canvas.height = Math.floor(height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Build deterministic static stars and warp seeds based on viewport
    const staticStars = Array.from({ length: 12 }, (_, i) => {
      const seed = i + 1;
      const angle = ((seed * 137.508) % 360) * (Math.PI / 180);
      const radius = (20 + ((seed * 13) % 60)) / 100; // fraction of min(width,height)
      const cx = width * 0.5 + Math.cos(angle) * Math.min(width, height) * radius * 0.5;
      const cy = height * 0.5 + Math.sin(angle) * Math.min(width, height) * radius * 0.5;
      return {
        x: cx,
        y: cy,
        size: 0.6 + ((seed * 7) % 18) / 10,
        phase: (seed * 37) % 360,
      };
    });

    const warp = Array.from({ length: 48 }, (_, index) => {
      const seed = index + 1;
      const angle = ((seed * 137.508) % 360) * (Math.PI / 180);
      const startRadius = 0.04 + ((seed * 13) % 26) / 100;
      const distance = 0.58 + ((seed * 29) % 62) / 100;
      const originX = 0.45 + ((seed * 11) % 20) / 100;
      const originY = 0.38 + ((seed * 17) % 24) / 100;

      return {
        originX: originX * width,
        originY: originY * height,
        x: Math.cos(angle) * distance * width,
        y: Math.sin(angle) * distance * height * 0.68,
        size: 1 + ((seed * 7) % 18) / 10,
        delay: -((seed * 0.19) % 4.8),
        duration: 3.4 + ((seed * 11) % 34) / 10,
      };
    });

    let last = performance.now();
    const minFrameTime = 1000 / 30; // cap to ~30fps
    let lastRender = performance.now();
    let isVisible = true;

    const visObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    visObserver.observe(canvas);

    const render = (t: number) => {
      const now = t;
      // Skip rendering when not visible or when tab is hidden
      if (!isVisible || document.hidden) {
        animationRef.current = window.requestAnimationFrame(render);
        return;
      }

      if (now - lastRender < minFrameTime) {
        animationRef.current = window.requestAnimationFrame(render);
        return;
      }

      const dt = now - last;
      last = now;
      lastRender = now;

      ctx.clearRect(0, 0, width, height);

      // draw static stars (twinkle)
      staticStars.forEach((s) => {
        const a = 0.45 + 0.45 * Math.sin((now / 800) + s.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // draw warp stars (flight animation)
      warp.forEach((w) => {
        const progress = ((now / 1000) % w.duration) / w.duration;
        const ease = Math.max(0, 1 - Math.abs(0.5 - progress) * 2);
        const px = w.originX + w.x * progress;
        const py = w.originY + w.y * progress;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${(0.6 * ease).toFixed(3)})`;
        ctx.arc(px, py, Math.max(0.6, w.size * 0.6), 0, Math.PI * 2);
        ctx.fill();
      });

      // draw shooting stars from state
      shootingStars.forEach((star) => {
        const d = star.duration * 1000;
        // estimate progress using removal window: star exists for ~d ms
        // we assume it was added recently; compute progress by mapping its id to a small offset
        const leftPx = (star.left / 100) * width;
        const topPx = (star.top / 100) * height;
        const tx = (star.travelX / 100) * width;
        const ty = (star.travelY / 100) * height;
        // approximate a phase using id to stagger
        const phase = (star.id % 7) / 7;
        const prog = Math.min(1, ((now / 1000 + phase * d / 1000) % (d / 1000)) / (d / 1000));
        const x = leftPx + tx * prog;
        const y = topPx + ty * prog;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((star.angle * Math.PI) / 180);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillRect(-star.length * 0.5 * (1 - prog), -1.5, star.length * (1 - prog), 3);
        ctx.restore();
      });

      animationRef.current = window.requestAnimationFrame(render);
    };

    animationRef.current = window.requestAnimationFrame(render);

    return () => {
      if (animationRef.current) window.cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
      try {
        visObserver.disconnect();
      } catch (e) {}
    };
  }, [shootingStars, musicOn, autoGrid]);

  return (
    <div
      className="universe-backdrop"
      data-active={autoGrid ? 'true' : 'false'}
      data-music={musicOn ? 'true' : 'false'}
      aria-hidden="true"
    >
      <div className="universe-nebula" />
      <div className="universe-orbit universe-orbit-one" />
      <div className="universe-orbit universe-orbit-two" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full universe-canvas" aria-hidden="true" />
    </div>
  );
}
