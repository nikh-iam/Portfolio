'use client';

import { useCallback, useEffect, useRef } from 'react';
import { usePointerPosition, type PointerPoint } from '@/hooks/usePointerPosition';
import { motionThemes, type MotionMode } from '@/lib/gridAnomaly';

type CoordinateCursorProps = {
  mode: MotionMode;
};

type MaskLifecycle = 'inactive' | 'entering' | 'active' | 'leaving';
type MaskBound = {
  headline: HTMLElement;
  line: HTMLElement;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

const DEFAULT_RADIUS = 4;
const MASK_OVERSCAN = 260;
const hiddenSelector = 'input, textarea, select, [contenteditable="true"]';

type CursorKind = 'default' | 'text' | 'link' | 'project' | 'next' | 'submit' | 'input' | 'mask';

const cursorConfig: Record<CursorKind, { radius: number; label: string }> = {
  default: { radius: 4, label: '' },
  text: { radius: 7, label: '' },
  link: { radius: 20, label: '->' },
  project: { radius: 32, label: 'VIEW' },
  next: { radius: 32, label: 'NEXT' },
  submit: { radius: 32, label: 'SEND' },
  input: { radius: 9, label: '' },
  mask: { radius: motionThemes.system.maskRadius, label: '' },
};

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

function resetMask(mask: HTMLElement) {
  mask.getAnimations().forEach((animation) => animation.cancel());
  mask.dataset.maskState = 'inactive';
  mask.style.setProperty('--mask-radius', `${DEFAULT_RADIUS}px`);
}

function normalizeCursorKind(value?: string): CursorKind | undefined {
  const normalized = value?.toLowerCase();
  if (
    normalized === 'text' ||
    normalized === 'link' ||
    normalized === 'project' ||
    normalized === 'next' ||
    normalized === 'submit' ||
    normalized === 'input' ||
    normalized === 'mask'
  ) {
    return normalized;
  }
  if (normalized === 'view') return 'project';
  if (normalized === 'open') return 'link';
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
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointRef = useRef({ x: -100, y: -100 });
  const activeMaskRef = useRef<HTMLElement | null>(null);
  const lifecycleRef = useRef<MaskLifecycle>('inactive');
  const radiusRef = useRef(DEFAULT_RADIUS);
  const maskAnimationRef = useRef<Animation | null>(null);
  const maskBoundsRef = useRef<MaskBound[]>([]);
  const releaseTimerRef = useRef<number | null>(null);
  const lastMaskPointRef = useRef({ x: -1000, y: -1000 });
  const scheduleRef = useRef<((point: PointerPoint) => void) | null>(null);

  const handlePointerPoint = useCallback((nextPoint: PointerPoint) => {
    scheduleRef.current?.(nextPoint);
  }, []);

  usePointerPosition(mode === 'full' ? handlePointerPoint : null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const labelNode = labelRef.current;
    if (!cursor || !labelNode || mode !== 'full') return undefined;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1100px)'
    );
    if (!finePointer.matches) return undefined;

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

    const animateMaskRadius = (
      mask: HTMLElement,
      from: number,
      to: number,
      duration: number,
      easing: string,
      state: MaskLifecycle,
      onComplete?: () => void
    ) => {
      cancelMaskAnimation();
      lifecycleRef.current = state;
      radiusRef.current = from;
      mask.dataset.maskState = state;
      mask.style.setProperty('--mask-radius', `${from}px`);

      const animation = mask.animate(
        [{ '--mask-radius': `${from}px` }, { '--mask-radius': `${to}px` }] as Keyframe[],
        { duration, easing, fill: 'forwards' }
      );
      maskAnimationRef.current = animation;

      animation.finished
        .then(() => {
          if (maskAnimationRef.current !== animation) return;
          maskAnimationRef.current = null;
          radiusRef.current = to;
          mask.style.setProperty('--mask-radius', `${to}px`);
          onComplete?.();
        })
        .catch(() => undefined);
    };

    const activateMask = (mask: HTMLElement, x: number, y: number) => {
      cancelReleaseTimer();
      const targetRadius = maskTargetRadius(mask);
      const activeMask = activeMaskRef.current;
      setMaskPoint(mask, x, y);
      lastMaskPointRef.current = { x, y };

      if (activeMask && activeMask !== mask) {
        const currentRadius = readMaskRadius(activeMask);
        cancelMaskAnimation();
        resetMask(activeMask);
        activeMaskRef.current = mask;
        lifecycleRef.current = 'active';
        radiusRef.current = currentRadius;
        mask.dataset.maskState = 'active';
        mask.style.setProperty('--mask-radius', `${currentRadius}px`);
        if (Math.abs(currentRadius - targetRadius) > 1) {
          animateMaskRadius(
            mask,
            currentRadius,
            targetRadius,
            180,
            'cubic-bezier(0.16, 1, 0.3, 1)',
            'active'
          );
        }
        return targetRadius;
      }

      if (!activeMask) {
        activeMaskRef.current = mask;
        animateMaskRadius(
          mask,
          DEFAULT_RADIUS,
          targetRadius,
          360,
          'cubic-bezier(0.16, 1, 0.3, 1)',
          'entering',
          () => {
            if (activeMaskRef.current !== mask) return;
            lifecycleRef.current = 'active';
            mask.dataset.maskState = 'active';
          }
        );
        return targetRadius;
      }

      if (lifecycleRef.current === 'leaving') {
        const currentRadius = readMaskRadius(mask);
        animateMaskRadius(
          mask,
          currentRadius,
          targetRadius,
          360,
          'cubic-bezier(0.16, 1, 0.3, 1)',
          'entering',
          () => {
            if (activeMaskRef.current !== mask) return;
            lifecycleRef.current = 'active';
            mask.dataset.maskState = 'active';
          }
        );
      }

      return targetRadius;
    };

    const releaseMask = () => {
      cancelReleaseTimer();
      const activeMask = activeMaskRef.current;
      if (!activeMask || lifecycleRef.current === 'leaving') return;

      const { x, y } = lastMaskPointRef.current;
      const from = readMaskRadius(activeMask);
      setMaskPoint(activeMask, x, y);
      animateMaskRadius(
        activeMask,
        from,
        DEFAULT_RADIUS,
        480,
        'cubic-bezier(0.22, 1, 0.36, 1)',
        'leaving',
        () => {
          if (activeMaskRef.current !== activeMask) return;
          resetMask(activeMask);
          activeMaskRef.current = null;
          lifecycleRef.current = 'inactive';
          radiusRef.current = DEFAULT_RADIUS;
        }
      );
    };

    const scheduleReleaseMask = () => {
      if (!activeMaskRef.current || releaseTimerRef.current !== null) return;
      releaseTimerRef.current = window.setTimeout(() => {
        releaseTimerRef.current = null;
        releaseMask();
      }, 60);
    };

    const update = () => {
      frameRef.current = null;
      const { x, y } = pointRef.current;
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
        const radius = activateMask(maskTarget.headline, x, y);
        setCursor(x, y, radius, {
          kind: 'mask',
          duration: lifecycleRef.current === 'leaving' ? 480 : 360,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        });
        return;
      }

      if (activeMaskRef.current) {
        scheduleReleaseMask();
      }

      const kind = resolveCursorKind(targetElement);
      const config = cursorConfig[kind];
      setCursor(x, y, config.radius, {
        hidden: hide,
        kind,
        duration: kind === 'default' ? 180 : 220,
      });
    };

    scheduleRef.current = (nextPoint: PointerPoint) => {
      pointRef.current = nextPoint;
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    const refreshLayout = () => {
      refreshMaskBounds();
      if (!activeMaskRef.current) return;
      const { x, y } = pointRef.current;
      setMaskPoint(activeMaskRef.current, x, y);
    };

    const hide = () => {
      cursor.dataset.cursorHidden = 'true';
      if (selectionActive()) {
        document.documentElement.classList.remove('custom-cursor-ready');
      }
      scheduleReleaseMask();
    };

    refreshMaskBounds();
    document.documentElement.classList.add('custom-cursor-ready');
    window.addEventListener('scroll', refreshLayout, { passive: true });
    window.addEventListener('resize', refreshLayout);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('selectionchange', hide);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      scheduleRef.current = null;
      cancelReleaseTimer();
      cancelMaskAnimation();
      window.removeEventListener('scroll', refreshLayout);
      window.removeEventListener('resize', refreshLayout);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('selectionchange', hide);
      if (activeMaskRef.current) resetMask(activeMaskRef.current);
      activeMaskRef.current = null;
      document.documentElement.classList.remove('custom-cursor-ready');
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <div ref={cursorRef} className="coordinate-cursor" data-cursor-hidden="true" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
