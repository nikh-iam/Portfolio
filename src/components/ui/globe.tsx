'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import createGlobe, { type COBEOptions } from 'cobe';
import { useMotionValue, useSpring } from 'motion/react';

const MOVEMENT_DAMPING = 1400;
const GLOBE_RADIUS_RATIO = 0.36;
const FOCUS_DURATION = 1900;
const TAU = Math.PI * 2;

type GlobeAnnotation = {
  label: string;
  location: [number, number];
  timeZone: string;
};

type ProjectedPoint = {
  left: number;
  top: number;
  visible: boolean;
};

type FocusState = {
  active: boolean;
  played: boolean;
  armed: boolean;
  startTime: number;
  startPhi: number;
  targetPhi: number;
};

const GLOBE_CONFIG: COBEOptions = {
  // Lower resolution and device pixel ratio for lighter rendering
  width: 640,
  height: 640,
  onRender: () => {},
  devicePixelRatio: 1.5,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 8000,
  mapBrightness: 1.0,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
};

export function Globe({
  annotation,
  autoRotate = true,
  focusOnView = false,
  rotationSpeed = 0.008,
  className,
  config = GLOBE_CONFIG,
}: {
  annotation?: GlobeAnnotation;
  autoRotate?: boolean;
  focusOnView?: boolean;
  rotationSpeed?: number;
  className?: string;
  config?: COBEOptions;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const globeLayerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const annotationRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const phiRef = useRef(0);
  const widthRef = useRef(0);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const focusRef = useRef<FocusState>({
    active: false,
    played: false,
    armed: false,
    startTime: 0,
    startPhi: 0,
    targetPhi: 0,
  });
  const [now, setNow] = useState<Date | null>(null);
  const [projectedPoint, setProjectedPoint] = useState<ProjectedPoint | null>(null);

  const annotationAngles = useMemo(() => {
    if (!annotation) return null;

    const [latitude, longitude] = annotation.location;
    return {
      latitude: (latitude * Math.PI) / 180,
      longitude: (longitude * Math.PI) / 180,
    };
  }, [annotation]);

  useEffect(() => {
    if (!annotation) return undefined;

    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 30_000);

    return () => window.clearInterval(interval);
  }, [annotation]);

  useEffect(() => {
    if (!focusOnView || !annotationAngles || !rootRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const focus = focusRef.current;

        if (!entry.isIntersecting || focus.played || !autoRotate) return;

        let targetPhi = -annotationAngles.longitude;
        while (targetPhi < 0) targetPhi += TAU;

        const startPhi = targetPhi - TAU * 1.25;
        phiRef.current = startPhi;
        focusRef.current = {
          active: true,
          played: false,
          armed: true,
          startTime: performance.now(),
          startPhi,
          targetPhi: targetPhi + TAU,
        };
      },
      { threshold: 0.45 }
    );

    observer.observe(rootRef.current);

    return () => observer.disconnect();
  }, [annotationAngles, autoRotate, focusOnView]);

  const r = useMotionValue(0);
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? 'grabbing' : 'grab';
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth;
      }
    };

    window.addEventListener('resize', onResize);
    onResize();

    let frame = 0;
    let isIntersecting = true;
    let isTabVisible = !document.hidden;

    // Pause or reduce rendering when globe is offscreen or tab is hidden
    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
    });
    if (rootRef.current) observer.observe(rootRef.current);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);
    const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

    // adapt rendering config to runtime capabilities
    const effectiveDPR = Math.min(1.25, window.devicePixelRatio || 1);
    const effectiveMapSamples = Math.max(2000, Math.floor((config.mapSamples ?? 8000) * 0.6));

    const globe = createGlobe(canvasRef.current!, {
      ...config,
      devicePixelRatio: effectiveDPR,
      mapSamples: effectiveMapSamples,
      width: Math.floor(widthRef.current * effectiveDPR),
      height: Math.floor(widthRef.current * effectiveDPR),
      onRender: (state) => {
        // if tab is hidden and not interacting, skip heavy updates
        const lowPower = !isIntersecting || !isTabVisible;

        // adapt skip rate: when lowPower, skip more frames
        const skipRate = lowPower ? 4 : 2;

        if (lowPower && !pointerInteracting.current && !focusRef.current.active) {
          // still allow minimal rotation but skip expensive per-frame work
          if (autoRotate && !focusOnView) phiRef.current += rotationSpeed * 0.25;
          // only update state once every skipRate frames
          if (frame % skipRate !== 0) {
            frame += 1;
            return;
          }
        }

        // normal rendering path continues below
        
        // throttle heavy ops when backgrounded
        
        const focus = focusRef.current;

        if (focus.active) {
          const progress = Math.min(1, (performance.now() - focus.startTime) / FOCUS_DURATION);
          const eased = easeOutCubic(progress);

          phiRef.current = focus.startPhi + (focus.targetPhi - focus.startPhi) * eased;

          if (progress >= 1) {
            focusRef.current = { ...focus, active: false, played: true };
            if (globeLayerRef.current) globeLayerRef.current.style.transform = 'scale(1)';
          }
        } else if (autoRotate && !focusOnView && !pointerInteracting.current) {
          phiRef.current += rotationSpeed * (lowPower ? 0.25 : 1);
        }

        state.phi = phiRef.current + rs.get();
        state.width = Math.floor(widthRef.current * effectiveDPR);
        state.height = Math.floor(widthRef.current * effectiveDPR);

        if (annotationAngles && annotationRef.current && markerRef.current && lineRef.current) {
          const shouldRevealAnnotation = !focusOnView || !autoRotate || focusRef.current.played;
          const phi = state.phi;
          const theta = config.theta ?? 0;
          const longitude = annotationAngles.longitude + phi;
          const latitude = annotationAngles.latitude;
          const x = Math.cos(latitude) * Math.sin(longitude);
          const y =
            Math.sin(latitude) * Math.cos(theta) -
            Math.cos(latitude) * Math.cos(longitude) * Math.sin(theta);
          const z =
            Math.sin(latitude) * Math.sin(theta) +
            Math.cos(latitude) * Math.cos(longitude) * Math.cos(theta);
          const visible = z > 0.12 && shouldRevealAnnotation;
          const left = (0.5 + x * GLOBE_RADIUS_RATIO) * 100;
          const top = (0.5 - y * GLOBE_RADIUS_RATIO) * 100;
          const focusProgress = focusRef.current.active
            ? Math.min(1, (performance.now() - focusRef.current.startTime) / FOCUS_DURATION)
            : focusRef.current.played
              ? 1
              : 0;

          if (frame % Math.max(1, skipRate) === 0) setProjectedPoint({ left, top, visible });
          frame += 1;
          if (globeLayerRef.current && focusRef.current.active) {
            const zoom = 1 + Math.sin(focusProgress * Math.PI) * 0.16;
            globeLayerRef.current.style.transformOrigin = `${left}% ${top}%`;
            globeLayerRef.current.style.transform = `scale(${zoom.toFixed(3)})`;
          }
          annotationRef.current.style.left = `${Math.min(72, Math.max(42, left + 18))}%`;
          annotationRef.current.style.top = `${Math.min(64, Math.max(34, top - 6))}%`;
          annotationRef.current.style.opacity = visible ? '1' : '0';
          annotationRef.current.style.visibility = visible ? 'visible' : 'hidden';
          markerRef.current.style.opacity = visible ? '1' : '0';
          markerRef.current.style.visibility = visible ? 'visible' : 'hidden';
          lineRef.current.style.opacity = visible ? '1' : '0';
          lineRef.current.style.visibility = visible ? 'visible' : 'hidden';
        }
      },
    });

    setTimeout(() => (canvasRef.current!.style.opacity = '1'), 0);
    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
      try {
        observer.disconnect();
      } catch (e) {
        // ignore
      }
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [annotationAngles, autoRotate, focusOnView, rotationSpeed, rs, config]);

  return (
    <div
      ref={rootRef}
      className={`absolute inset-0 mx-auto aspect-square w-full max-w-[37.5rem] ${className ?? ''}`}
    >
      <div
        ref={globeLayerRef}
        className="absolute inset-0 transition-transform duration-300 ease-out"
      >
        <canvas
          className="size-full opacity-0 transition-opacity duration-500 contain-[layout_paint_size]"
          ref={canvasRef}
          onPointerDown={(e) => {
            pointerInteracting.current = e.clientX;
            updatePointerInteraction(e.clientX);
          }}
          onPointerUp={() => updatePointerInteraction(null)}
          onPointerOut={() => updatePointerInteraction(null)}
          onMouseMove={(e) => updateMovement(e.clientX)}
          onTouchMove={(e) => e.touches[0] && updateMovement(e.touches[0].clientX)}
        />
      </div>
      {annotation && (
        <div className="pointer-events-none absolute inset-0">
          {projectedPoint && projectedPoint.visible && (
            <svg
              className="absolute inset-0 z-10 h-full w-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <polyline
                points={`${projectedPoint.left},${projectedPoint.top} ${projectedPoint.left + 8},${projectedPoint.top} ${Math.min(72, Math.max(42, projectedPoint.left + 18))},${Math.min(64, Math.max(34, projectedPoint.top - 6))}`}
                stroke="var(--primary)"
                strokeOpacity="0.62"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
          <span
            ref={markerRef}
            className="absolute z-20 grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center border border-primary/70 bg-background/75 shadow-[0_0_8px_var(--primary)] before:absolute before:left-1/2 before:top-[-0.375rem] before:h-[1.7rem] before:w-px before:-translate-x-1/2 before:bg-primary/45 after:absolute after:left-[-0.375rem] after:top-1/2 after:h-px after:w-[1.7rem] after:-translate-y-1/2 after:bg-primary/45"
            style={{
              left: projectedPoint ? `${projectedPoint.left}%` : undefined,
              top: projectedPoint ? `${projectedPoint.top}%` : undefined,
            }}
          >
            <span className="h-1.5 w-1.5 bg-primary shadow-[0_0_14px_var(--primary)]" />
          </span>
          <span ref={lineRef} className="hidden" />
          <div
            ref={annotationRef}
            className="absolute z-20 grid min-w-[9.75rem] -translate-x-1/2 -translate-y-1/2 grid-cols-[auto_1fr] overflow-hidden rounded-md border border-border/70 bg-background/78 opacity-0 shadow-[0_14px_34px_color-mix(in_srgb,var(--background)_72%,transparent)] backdrop-blur-md transition-opacity duration-200"
          >
            <span className="border-r border-border/60 px-2.5 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {annotation.label}
            </span>
            <time className="px-3 py-2 font-mono text-base font-bold leading-none text-foreground">
              {now
                ? new Intl.DateTimeFormat('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                    timeZone: annotation.timeZone,
                  }).format(now)
                : '--:--'}
            </time>
          </div>
        </div>
      )}
    </div>
  );
}
