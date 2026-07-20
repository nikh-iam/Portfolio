'use client';

import { useCallback, useEffect, useRef } from 'react';
import { usePointerPosition, type PointerPoint } from '@/hooks/usePointerPosition';
import { getLensShape, type CursorVelocity } from '@/lib/cursorMath';
import { motionThemes, type MotionMode } from '@/lib/gridAnomaly';

type CoordinateCursorProps = {
  mode: MotionMode;
};

type VisualPhase = 'cursor' | 'expanding' | 'masked' | 'returning';
type MaskBound = {
  headline: HTMLElement;
  line: HTMLElement;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

const DEFAULT_RADIUS = 5.5;
const MASK_OVERSCAN = 260;
const hiddenSelector = 'input, textarea, select, [contenteditable="true"]';
const expandEase = 'cubic-bezier(0.16, 1, 0.3, 1)';
const returnDuration = 680;

type CursorKind = 'default' | 'text' | 'link' | 'project' | 'open' | 'next' | 'submit' | 'input';

const cursorConfig: Record<CursorKind, { radius: number; label: string }> = {
  default: { radius: 5.5, label: '' },
  text: { radius: 5.5, label: '' },
  link: { radius: 23, label: '->' },
  project: { radius: 36, label: 'VIEW CASE' },
  open: { radius: 28, label: 'OPEN' },
  next: { radius: 36, label: 'NEXT' },
  submit: { radius: 36, label: 'SEND' },
  input: { radius: 9, label: '' },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getLensVisual(radius: number, targetRadius: number, velocity: CursorVelocity) {
  const progress = clamp((radius - DEFAULT_RADIUS) / (targetRadius - DEFAULT_RADIUS), 0, 1);
  const shape = getLensShape(velocity);
  const dotSize = DEFAULT_RADIUS * 2;

  return {
    width: dotSize + (shape.width - dotSize) * progress,
    height: dotSize + (shape.height - dotSize) * progress,
    rotation: shape.rotation * progress,
  };
}

function selectionActive() {
  const selection = window.getSelection();
  return Boolean(selection && selection.type === 'Range' && selection.toString().length > 0);
}

function getMaskLine(x: number, y: number, bounds: MaskBound[]) {
  const directHit = document
    .elementsFromPoint(x, y)
    .map((element) =>
      element instanceof HTMLElement ? element.closest<HTMLElement>('[data-mask-line]') : null
    )
    .find((element): element is HTMLElement => Boolean(element));
  if (directHit) {
    const headline = directHit.closest<HTMLElement>('[data-signal-headline]');
    return headline ? { headline, line: directHit } : undefined;
  }

  const bound = bounds.find((item) => {
    return x >= item.left && x <= item.right && y >= item.top && y <= item.bottom;
  });
  return bound ? { headline: bound.headline, line: bound.line } : undefined;
}

function readMaskRadius(mask: HTMLElement) {
  const value = window.getComputedStyle(mask).getPropertyValue('--mask-radius');
  const radius = Number.parseFloat(value);
  return Number.isFinite(radius) ? radius : DEFAULT_RADIUS;
}

function maskTargetRadius(mask: HTMLElement) {
  const radius = Number(mask.dataset.maskRadius || motionThemes.system.maskRadius);
  return Number.isFinite(radius) ? radius : motionThemes.system.maskRadius;
}

function setMaskPoint(mask: HTMLElement, x: number, y: number) {
  const rect = mask.getBoundingClientRect();
  mask.style.setProperty('--mask-x', `${x - rect.left + MASK_OVERSCAN}px`);
  mask.style.setProperty('--mask-y', `${y - rect.top + MASK_OVERSCAN}px`);
}

function setMaskVisual(
  mask: HTMLElement,
  x: number,
  y: number,
  radius: number,
  velocity: CursorVelocity
) {
  const lens = getLensVisual(radius, maskTargetRadius(mask), velocity);
  setMaskPoint(mask, x, y);
  mask.style.setProperty('--mask-radius', `${radius}px`);
  mask.style.setProperty('--lens-width', `${lens.width}px`);
  mask.style.setProperty('--lens-height', `${lens.height}px`);
  mask.style.setProperty('--lens-rotation', `${lens.rotation}rad`);
}

function clearMask(mask: HTMLElement) {
  mask.getAnimations().forEach((animation) => animation.cancel());
  mask.dataset.maskState = 'inactive';
  mask.style.setProperty('--mask-radius', `${DEFAULT_RADIUS}px`);
  mask.style.setProperty('--lens-width', `${DEFAULT_RADIUS * 2}px`);
  mask.style.setProperty('--lens-height', `${DEFAULT_RADIUS * 2}px`);
  mask.style.setProperty('--lens-rotation', '0rad');
  mask.style.setProperty('--mask-x', '-1000px');
  mask.style.setProperty('--mask-y', '-1000px');
}

function normalizeCursorKind(value?: string): CursorKind | undefined {
  const normalized = value?.toLowerCase();
  if (
    normalized === 'text' ||
    normalized === 'link' ||
    normalized === 'project' ||
    normalized === 'open' ||
    normalized === 'next' ||
    normalized === 'submit' ||
    normalized === 'input'
  ) {
    return normalized;
  }
  if (normalized === 'view') return 'project';
  if (normalized === 'send') return 'submit';
  return undefined;
}

function resolveCursorKind(targetElement: Element | null): CursorKind {
  if (!targetElement) return 'default';
  const explicit = normalizeCursorKind(
    targetElement.closest<HTMLElement>('[data-cursor]')?.dataset.cursor
  );
  if (explicit) return explicit;
  if (targetElement.closest(hiddenSelector)) return 'input';
  if (targetElement.closest('button[type="submit"]')) return 'submit';
  if (targetElement.closest('[data-cursor="link"]')) return 'link';
  if (targetElement.closest('[data-cursor="project"]')) return 'project';
  if (targetElement.closest('[data-cursor="next"]')) return 'next';
  if (targetElement.closest('[data-cursor="submit"]')) return 'submit';
  return 'default';
}

export default function CoordinateCursor({ mode }: CoordinateCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const returnFrameRef = useRef<number | null>(null);
  const livePointRef = useRef({ x: -100, y: -100 });
  const previousPointRef = useRef({ x: -100, y: -100, time: 0 });
  const velocityRef = useRef<CursorVelocity>({ x: 0, y: 0 });
  const visualPointRef = useRef({ x: -100, y: -100 });
  const activeMaskRef = useRef<HTMLElement | null>(null);
  const phaseRef = useRef<VisualPhase>('cursor');
  const radiusRef = useRef(DEFAULT_RADIUS);
  const maskAnimationRef = useRef<Animation | null>(null);
  const maskBoundsRef = useRef<MaskBound[]>([]);
  const releaseTimerRef = useRef<number | null>(null);
  const scheduleRef = useRef<((point: PointerPoint) => void) | null>(null);

  const handlePointerPoint = useCallback((nextPoint: PointerPoint) => {
    scheduleRef.current?.(nextPoint);
  }, []);

  usePointerPosition(mode === 'full' ? handlePointerPoint : null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const orb = orbRef.current;
    const labelNode = labelRef.current;
    if (!cursor || !orb || !labelNode || mode !== 'full') return undefined;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1100px)'
    );
    if (!finePointer.matches) return undefined;

    const cursorOwnsVisual = () => phaseRef.current === 'cursor';

    const writeDebugState = () => {
      document.documentElement.dataset.maskPhase = phaseRef.current;
      document.documentElement.style.setProperty('--mask-visual-radius', `${radiusRef.current}px`);
      document.documentElement.style.setProperty('--cursor-live-x', `${livePointRef.current.x}px`);
      document.documentElement.style.setProperty('--cursor-live-y', `${livePointRef.current.y}px`);
      document.documentElement.style.setProperty(
        '--cursor-visual-x',
        `${visualPointRef.current.x}px`
      );
      document.documentElement.style.setProperty(
        '--cursor-visual-y',
        `${visualPointRef.current.y}px`
      );
    };

    const setCursor = (
      x: number,
      y: number,
      radius: number,
      options: {
        hidden?: boolean;
        kind?: CursorKind;
        duration?: number;
        ease?: string;
      } = {}
    ) => {
      const kind = options.kind ?? 'default';
      const config = cursorConfig[kind];
      cursor.style.setProperty('--cursor-x', `${x}px`);
      cursor.style.setProperty('--cursor-y', `${y}px`);
      cursor.style.setProperty('--cursor-size', `${radius * 2}px`);
      cursor.style.setProperty('--cursor-duration', `${options.duration ?? 180}ms`);
      cursor.style.setProperty('--cursor-ease', options.ease ?? 'var(--ease-out-expo)');
      cursor.dataset.cursorHidden = options.hidden ? 'true' : 'false';
      cursor.dataset.cursorKind = kind;
      labelNode.textContent = config.label;
    };

    const setOrb = (
      x: number,
      y: number,
      radius: number,
      opacity: number,
      velocity: CursorVelocity = { x: 0, y: 0 },
      targetRadius = motionThemes.system.maskRadius
    ) => {
      const lens = getLensVisual(radius, targetRadius, velocity);
      orb.style.setProperty('--return-orb-x', `${x}px`);
      orb.style.setProperty('--return-orb-y', `${y}px`);
      orb.style.setProperty('--return-orb-width', `${lens.width}px`);
      orb.style.setProperty('--return-orb-height', `${lens.height}px`);
      orb.style.setProperty('--return-orb-rotation', `${lens.rotation}rad`);
      orb.style.opacity = String(opacity);
    };

    const hideOrb = () => {
      orb.style.opacity = '0';
    };

    const hideCursorForMask = () => {
      cursor.dataset.cursorHidden = 'true';
      cursor.dataset.cursorKind = 'default';
      labelNode.textContent = '';
    };

    const cancelReturnAnimation = () => {
      if (returnFrameRef.current !== null) window.cancelAnimationFrame(returnFrameRef.current);
      returnFrameRef.current = null;
      hideOrb();
    };

    const cancelMaskAnimation = () => {
      maskAnimationRef.current?.cancel();
      maskAnimationRef.current = null;
    };

    const cancelReleaseTimer = () => {
      if (releaseTimerRef.current === null) return;
      window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = null;
    };

    const refreshMaskBounds = () => {
      maskBoundsRef.current = Array.from(document.querySelectorAll<HTMLElement>('[data-mask-line]'))
        .map((line) => {
          const headline = line.closest<HTMLElement>('[data-signal-headline]');
          if (!headline) return null;
          const rect = line.getBoundingClientRect();
          return {
            headline,
            line,
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
          };
        })
        .filter((item): item is MaskBound => Boolean(item));
    };

    const setMaskPhase = (mask: HTMLElement, phase: VisualPhase) => {
      phaseRef.current = phase;
      mask.dataset.maskState = phase === 'cursor' ? 'inactive' : phase;
      writeDebugState();
    };

    const easeOutExpo = (value: number) => (value >= 1 ? 1 : 1 - Math.pow(2, -10 * value));
    const easeReturnRadius = (value: number) => 1 - Math.pow(1 - value, 3);
    const easeReturnPosition = (value: number) => {
      const delayed = Math.max(0, Math.min(1, (value - 0.18) / 0.82));
      return easeOutExpo(delayed);
    };

    const animateMaskRadius = (
      mask: HTMLElement,
      from: number,
      to: number,
      duration: number,
      easing: string,
      phase: VisualPhase,
      onComplete?: () => void
    ) => {
      cancelMaskAnimation();
      radiusRef.current = from;
      setMaskPhase(mask, phase);
      const velocity = velocityRef.current;
      const targetRadius = maskTargetRadius(mask);
      const fromLens = getLensVisual(from, targetRadius, velocity);
      const toLens = getLensVisual(to, targetRadius, velocity);
      setMaskVisual(mask, visualPointRef.current.x, visualPointRef.current.y, from, velocity);

      const animation = mask.animate(
        [
          {
            '--mask-radius': `${from}px`,
            '--lens-width': `${fromLens.width}px`,
            '--lens-height': `${fromLens.height}px`,
            '--lens-rotation': `${fromLens.rotation}rad`,
          },
          {
            '--mask-radius': `${to}px`,
            '--lens-width': `${toLens.width}px`,
            '--lens-height': `${toLens.height}px`,
            '--lens-rotation': `${toLens.rotation}rad`,
          },
        ] as Keyframe[],
        { duration, easing, fill: 'forwards' }
      );
      maskAnimationRef.current = animation;

      animation.finished
        .then(() => {
          if (maskAnimationRef.current !== animation) return;
          maskAnimationRef.current = null;
          radiusRef.current = to;
          setMaskVisual(mask, visualPointRef.current.x, visualPointRef.current.y, to, velocityRef.current);
          writeDebugState();
          onComplete?.();
        })
        .catch(() => undefined);
    };

    const switchActiveMask = (nextMask: HTMLElement, x: number, y: number) => {
      cancelReturnAnimation();
      const previous = activeMaskRef.current;
      const currentRadius = previous ? readMaskRadius(previous) : radiusRef.current;
      if (previous && previous !== nextMask) {
        clearMask(previous);
      }
      activeMaskRef.current = nextMask;
      radiusRef.current = currentRadius;
      visualPointRef.current = { x, y };
      setMaskVisual(nextMask, x, y, currentRadius, velocityRef.current);
      nextMask.style.setProperty('--mask-reveal-opacity', '1');
      setMaskPhase(nextMask, 'masked');
    };

    const activateMask = (mask: HTMLElement, x: number, y: number) => {
      cancelReleaseTimer();
      cancelReturnAnimation();
      hideCursorForMask();
      const targetRadius = maskTargetRadius(mask);
      visualPointRef.current = { x, y };
      mask.style.setProperty('--mask-reveal-opacity', '1');

      if (activeMaskRef.current && activeMaskRef.current !== mask) {
        switchActiveMask(mask, x, y);
        if (Math.abs(radiusRef.current - targetRadius) > 1) {
          animateMaskRadius(
            mask,
            radiusRef.current,
            targetRadius,
            180,
            expandEase,
            'expanding',
            () => {
              if (activeMaskRef.current !== mask) return;
              setMaskPhase(mask, 'masked');
            }
          );
        }
        return;
      }

      activeMaskRef.current = mask;
      setMaskVisual(mask, x, y, radiusRef.current, velocityRef.current);

      if (phaseRef.current === 'returning') {
        const currentRadius = readMaskRadius(mask);
        radiusRef.current = currentRadius;
        animateMaskRadius(mask, currentRadius, targetRadius, 420, expandEase, 'expanding', () => {
          if (activeMaskRef.current !== mask) return;
          setMaskPhase(mask, 'masked');
        });
        return;
      }

      if (phaseRef.current === 'cursor') {
        radiusRef.current = DEFAULT_RADIUS;
        animateMaskRadius(mask, DEFAULT_RADIUS, targetRadius, 420, expandEase, 'expanding', () => {
          if (activeMaskRef.current !== mask) return;
          setMaskPhase(mask, 'masked');
        });
        return;
      }

      radiusRef.current = readMaskRadius(mask);
      setMaskPhase(mask, phaseRef.current === 'expanding' ? 'expanding' : 'masked');
    };

    const finishCollapse = (mask: HTMLElement) => {
      if (activeMaskRef.current !== mask) return;
      const target = document.elementFromPoint(livePointRef.current.x, livePointRef.current.y);
      const kind = resolveCursorKind(target instanceof Element ? target : null);
      setCursor(livePointRef.current.x, livePointRef.current.y, cursorConfig[kind].radius, {
        hidden: selectionActive(),
        kind,
        duration: 0,
      });
      clearMask(mask);
      activeMaskRef.current = null;
      phaseRef.current = 'cursor';
      radiusRef.current = DEFAULT_RADIUS;
      visualPointRef.current = { ...livePointRef.current };
      hideOrb();
      writeDebugState();
    };

    const releaseMask = () => {
      cancelReleaseTimer();
      const activeMask = activeMaskRef.current;
      if (!activeMask || phaseRef.current === 'returning') return;

      cancelMaskAnimation();
      hideCursorForMask();
      const from = readMaskRadius(activeMask);
      const start = { ...visualPointRef.current };
      const startTime = performance.now();
      radiusRef.current = from;
      setMaskPhase(activeMask, 'returning');
      const targetRadius = maskTargetRadius(activeMask);
      setOrb(start.x, start.y, from, 0, velocityRef.current, targetRadius);

      const tick = (time: number) => {
        if (activeMaskRef.current !== activeMask || phaseRef.current !== 'returning') {
          returnFrameRef.current = null;
          return;
        }

        const progress = Math.min(1, (time - startTime) / returnDuration);
        const radiusProgress = easeReturnRadius(progress);
        const positionProgress = easeReturnPosition(progress);
        const live = livePointRef.current;
        const x = start.x + (live.x - start.x) * positionProgress;
        const y = start.y + (live.y - start.y) * positionProgress;
        const radius = from + (DEFAULT_RADIUS - from) * radiusProgress;
        const detachProgress = Math.max(0, Math.min(1, (progress - 0.08) / 0.18));
        const revealOpacity = 1 - detachProgress;
        const orbOpacity = detachProgress;

        visualPointRef.current = { x, y };
        radiusRef.current = radius;
        setMaskVisual(activeMask, x, y, radius, velocityRef.current);
        activeMask.style.setProperty('--mask-reveal-opacity', String(revealOpacity));
        setOrb(x, y, radius, orbOpacity, velocityRef.current, targetRadius);
        writeDebugState();

        if (progress < 1) {
          returnFrameRef.current = window.requestAnimationFrame(tick);
          return;
        }

        returnFrameRef.current = null;
        visualPointRef.current = { ...livePointRef.current };
        radiusRef.current = DEFAULT_RADIUS;
        setOrb(
          livePointRef.current.x,
          livePointRef.current.y,
          DEFAULT_RADIUS,
          1,
          { x: 0, y: 0 },
          targetRadius
        );
        finishCollapse(activeMask);
      };

      returnFrameRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleReleaseMask = () => {
      if (!activeMaskRef.current || releaseTimerRef.current !== null) return;
      releaseTimerRef.current = window.setTimeout(() => {
        releaseTimerRef.current = null;
        releaseMask();
      }, 65);
    };

    const update = () => {
      frameRef.current = null;
      const { x, y } = livePointRef.current;
      const target = document.elementFromPoint(x, y);
      const targetElement = target instanceof Element ? target : null;
      const selection = selectionActive();
      const hide =
        !targetElement ||
        selection ||
        document.documentElement.dataset.routeTransition === 'active';
      document.documentElement.classList.toggle('custom-cursor-ready', !selection);
      const maskTarget = hide ? null : getMaskLine(x, y, maskBoundsRef.current);

      if (maskTarget) {
        activateMask(maskTarget.headline, x, y);
        writeDebugState();
        return;
      }

      if (!cursorOwnsVisual()) {
        scheduleReleaseMask();
        hideCursorForMask();
        writeDebugState();
        return;
      }

      visualPointRef.current = { x, y };
      const kind = resolveCursorKind(targetElement);
      const config = cursorConfig[kind];
      setCursor(x, y, config.radius, {
        hidden: hide,
        kind,
        duration: kind === 'default' ? 180 : 220,
      });
      writeDebugState();
    };

    scheduleRef.current = (nextPoint: PointerPoint) => {
      const now = performance.now();
      const previous = previousPointRef.current;
      const elapsed = previous.time > 0 ? Math.max(16, now - previous.time) : 16;
      velocityRef.current = {
        x: ((nextPoint.x - previous.x) / elapsed) * 1000,
        y: ((nextPoint.y - previous.y) / elapsed) * 1000,
      };
      previousPointRef.current = { ...nextPoint, time: now };
      livePointRef.current = nextPoint;
      if (phaseRef.current !== 'returning') {
        visualPointRef.current = nextPoint;
      }
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    const refreshLayout = () => {
      refreshMaskBounds();
      if (!activeMaskRef.current) return;
      setMaskVisual(
        activeMaskRef.current,
        visualPointRef.current.x,
        visualPointRef.current.y,
        radiusRef.current,
        velocityRef.current
      );
    };

    const hide = () => {
      cursor.dataset.cursorHidden = 'true';
      if (selectionActive()) {
        document.documentElement.classList.remove('custom-cursor-ready');
      }
      scheduleReleaseMask();
    };

    refreshMaskBounds();
    writeDebugState();
    document.documentElement.classList.add('custom-cursor-ready');
    window.addEventListener('scroll', refreshLayout, { passive: true });
    window.addEventListener('resize', refreshLayout);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('selectionchange', hide);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      if (returnFrameRef.current !== null) window.cancelAnimationFrame(returnFrameRef.current);
      scheduleRef.current = null;
      cancelReleaseTimer();
      cancelMaskAnimation();
      window.removeEventListener('scroll', refreshLayout);
      window.removeEventListener('resize', refreshLayout);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('selectionchange', hide);
      if (activeMaskRef.current) clearMask(activeMaskRef.current);
      hideOrb();
      activeMaskRef.current = null;
      phaseRef.current = 'cursor';
      document.documentElement.classList.remove('custom-cursor-ready');
      delete document.documentElement.dataset.maskPhase;
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <>
      <div ref={orbRef} className="mask-return-orb" aria-hidden="true" />
      <div
        ref={cursorRef}
        className="coordinate-cursor"
        data-cursor-hidden="true"
        aria-hidden="true"
      >
        <span ref={labelRef} />
      </div>
    </>
  );
}
