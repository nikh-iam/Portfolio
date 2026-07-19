'use client';

import { useEffect, useRef } from 'react';
import { subscribePointerPosition, type PointerPoint } from '@/hooks/usePointerPosition';
import { motionThemes, type MotionMode, type MotionTheme } from '@/lib/gridAnomaly';
import { GRID_ATTRACTION, getGridAttractionTarget, stepElasticOffset } from '@/lib/fieldResponse';

type FluidGridProps = {
  mode: MotionMode;
};

type GridPoint = {
  baseX: number;
  baseY: number;
  currentX: number;
  currentY: number;
  velocityX: number;
  velocityY: number;
  influence: number;
};

type GridLine = {
  points: GridPoint[];
};

const pointerState = {
  x: -9999,
  y: -9999,
  lastX: -9999,
  lastY: -9999,
  velocityX: 0,
  velocityY: 0,
  speed: 0,
  active: false,
};

function createPoint(baseX: number, baseY: number): GridPoint {
  return {
    baseX,
    baseY,
    currentX: 0,
    currentY: 0,
    velocityX: 0,
    velocityY: 0,
    influence: 0,
  };
}

function getTheme(): MotionTheme {
  const value = document.querySelector('main')?.getAttribute('data-motion-theme');
  return value === 'clinical' || value === 'signal' || value === 'inference' || value === 'archive'
    ? value
    : 'system';
}

function drawSmoothLine(context: CanvasRenderingContext2D, points: GridPoint[]) {
  if (points.length === 0) return;

  context.beginPath();
  context.moveTo(points[0].baseX + points[0].currentX, points[0].baseY + points[0].currentY);

  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    const currentX = current.baseX + current.currentX;
    const currentY = current.baseY + current.currentY;
    const nextX = next.baseX + next.currentX;
    const nextY = next.baseY + next.currentY;
    context.quadraticCurveTo(currentX, currentY, (currentX + nextX) / 2, (currentY + nextY) / 2);
  }

  const last = points.at(-1);
  if (last) context.lineTo(last.baseX + last.currentX, last.baseY + last.currentY);
  context.stroke();
}

export default function FluidGrid({ mode }: FluidGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const linesRef = useRef<GridLine[]>([]);
  const scrollVelocityRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || mode !== 'full') return undefined;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return undefined;

    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1100px)');
    if (!media.matches) return undefined;

    const setReady = (ready: boolean) => {
      document.documentElement.dataset.fluidGridReady = ready ? 'true' : 'false';
    };

    const buildGrid = () => {
      const lines: GridLine[] = [];
      const pagePadding =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-padding')) ||
        24;
      const columns = window.innerWidth >= 1200 ? 12 : window.innerWidth >= 768 ? 8 : 4;
      const columnGap = (window.innerWidth - pagePadding * 2) / columns;
      const rowGap = 128;
      const sampleSpacing = GRID_ATTRACTION.sampleSpacing;

      for (
        let column = pagePadding;
        column <= window.innerWidth - pagePadding + 1;
        column += columnGap
      ) {
        const points: GridPoint[] = [];
        for (
          let row = -sampleSpacing;
          row <= window.innerHeight + sampleSpacing;
          row += sampleSpacing
        ) {
          points.push(createPoint(column, row));
        }
        lines.push({ points });
      }

      for (let row = 0; row <= window.innerHeight + rowGap; row += rowGap) {
        const points: GridPoint[] = [];
        for (
          let column = -sampleSpacing;
          column <= window.innerWidth + sampleSpacing;
          column += sampleSpacing
        ) {
          points.push(createPoint(column, row));
        }
        lines.push({ points });
      }

      linesRef.current = lines;
    };

    const drawRest = () => {
      const theme = motionThemes[getTheme()];
      const opacity = Math.max(0.3, Math.min(0.42, 0.34 * theme.gridResponse));
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.strokeStyle = `rgba(241, 240, 236, ${opacity})`;
      context.lineWidth = 1;
      linesRef.current.forEach((line) => drawSmoothLine(context, line.points));
    };

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.ceil(window.innerWidth * dpr);
      canvas.height = Math.ceil(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      drawRest();
      schedule();
    };

    const updatePointer = (nextPoint: PointerPoint) => {
      const nextVelocityX = nextPoint.x - pointerState.x;
      const nextVelocityY = nextPoint.y - pointerState.y;
      pointerState.lastX = pointerState.x;
      pointerState.lastY = pointerState.y;
      pointerState.x = nextPoint.x;
      pointerState.y = nextPoint.y;
      pointerState.velocityX = Number.isFinite(nextVelocityX) ? nextVelocityX : 0;
      pointerState.velocityY = Number.isFinite(nextVelocityY) ? nextVelocityY : 0;
      pointerState.speed = Math.hypot(pointerState.velocityX, pointerState.velocityY) * 60;
      pointerState.active = true;
      schedule();
    };

    const settlePoint = (point: GridPoint, targetX: number, targetY: number) => {
      const nextX = stepElasticOffset(
        point.currentX,
        point.velocityX,
        targetX,
        GRID_ATTRACTION.stiffness,
        GRID_ATTRACTION.damping
      );
      const nextY = stepElasticOffset(
        point.currentY,
        point.velocityY,
        targetY,
        GRID_ATTRACTION.stiffness,
        GRID_ATTRACTION.damping
      );
      point.currentX = nextX.value;
      point.currentY = nextY.value;
      point.velocityX = nextX.velocity;
      point.velocityY = nextY.velocity;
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
      const velocityBoost =
        Math.min(1, Math.max(0, pointerState.speed / 1200)) * GRID_ATTRACTION.velocityBoost;
      const effectiveRadius = GRID_ATTRACTION.radius * (1 + velocityBoost);
      const effectiveDisplacement = GRID_ATTRACTION.maxDisplacement * (1 + velocityBoost * 0.5);
      const lagScale = GRID_ATTRACTION.centerLag;
      const fieldX =
        pointerState.x -
        Math.max(
          -GRID_ATTRACTION.maxCenterLag,
          Math.min(GRID_ATTRACTION.maxCenterLag, pointerState.velocityX * lagScale)
        );
      const fieldY =
        pointerState.y -
        Math.max(
          -GRID_ATTRACTION.maxCenterLag,
          Math.min(GRID_ATTRACTION.maxCenterLag, pointerState.velocityY * lagScale)
        );

      let maxOffset = 0;
      let maxVelocity = 0;
      let maxInfluence = 0;

      for (const line of linesRef.current) {
        for (const point of line.points) {
          const target = pointerState.active
            ? getGridAttractionTarget({
                pointX: point.baseX,
                pointY: point.baseY,
                pointerX: fieldX,
                pointerY: fieldY,
                radius: effectiveRadius,
                maxDisplacement: effectiveDisplacement,
                strength: GRID_ATTRACTION.strength * theme.gridResponse,
              })
            : { x: 0, y: 0, influence: 0 };

          point.influence = target.influence;
          settlePoint(point, target.x, target.y);

          maxOffset = Math.max(maxOffset, Math.abs(point.currentX), Math.abs(point.currentY));
          maxVelocity = Math.max(maxVelocity, Math.abs(point.velocityX), Math.abs(point.velocityY));
          maxInfluence = Math.max(maxInfluence, point.influence);
        }
      }

      scrollVelocityRef.current *= 0.72;
      const opacity =
        0.32 +
        Math.min(GRID_ATTRACTION.opacityBoost, maxInfluence * GRID_ATTRACTION.opacityBoost) +
        Math.min(0.04, Math.abs(scrollVelocityRef.current) * 0.12);

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.strokeStyle = `rgba(241, 240, 236, ${opacity})`;
      context.lineWidth = 1;
      linesRef.current.forEach((line) => drawSmoothLine(context, line.points));

      document.documentElement.style.setProperty('--fluid-grid-max-offset', maxOffset.toFixed(3));
      document.documentElement.style.setProperty(
        '--fluid-grid-max-velocity',
        maxVelocity.toFixed(3)
      );
      document.documentElement.style.setProperty('--fluid-grid-radius', effectiveRadius.toFixed(1));

      const settled =
        maxOffset < GRID_ATTRACTION.settleOffsetEpsilon &&
        maxVelocity < GRID_ATTRACTION.settleVelocityEpsilon &&
        Math.abs(scrollVelocityRef.current) < 0.01;

      if (!settled) frameRef.current = window.requestAnimationFrame(draw);
    };

    function schedule() {
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(draw);
    }

    const handlePointerLeave = () => {
      pointerState.active = false;
      schedule();
    };

    const handleScroll = () => {
      scrollVelocityRef.current = 1;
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
    const unsubscribePointer = subscribePointerPosition(updatePointer);
    window.addEventListener('resize', resize);
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      setReady(false);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      unsubscribePointer();
      window.removeEventListener('resize', resize);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.documentElement.style.removeProperty('--fluid-grid-max-offset');
      document.documentElement.style.removeProperty('--fluid-grid-max-velocity');
      document.documentElement.style.removeProperty('--fluid-grid-radius');
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return <canvas ref={canvasRef} className="fluid-grid-canvas" aria-hidden="true" />;
}
