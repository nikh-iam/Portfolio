'use client';

import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePointerPosition, type PointerPoint } from '@/hooks/usePointerPosition';
import { getLensShape, type CursorVelocity } from '@/lib/cursorMath';
import type { MotionMode } from '@/lib/gridAnomaly';

type CoordinateCursorProps = {
  mode: MotionMode;
};

type CursorKind = 'default' | 'text' | 'link' | 'project' | 'open' | 'next' | 'submit' | 'input';
type CursorVisualMode = CursorKind | 'lens';
type CursorPhase = 'default' | 'expanding' | 'lens' | 'shrinking' | 'reentering';

type MaskBound = {
  headline: HTMLElement;
  line: HTMLElement;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

type CursorGeometry = {
  width: number;
  height: number;
  borderRadius: string;
  label: string;
  mode: CursorVisualMode;
  primaryOpacity: number;
  secondaryOpacity: number;
  tertiaryOpacity: number;
  paintOpacity: number;
};

type GeometryState = {
  width: number;
  height: number;
  primaryOpacity: number;
  secondaryOpacity: number;
  tertiaryOpacity: number;
  paintOpacity: number;
};

const MASK_OVERSCAN = 260;
const DEFAULT_BLOB_SIZE = 22;
const MASK_LEAVE_GRACE = 55;
const FOLLOWER_EASE = 0.28;
const FOLLOWER_EPSILON = 0.18;
const LENS_EXPAND_DURATION = 0.18;
const LENS_SHRINK_DURATION = 0.22;
const BLOB_REENTRY_DELAY = 0.14;
const hiddenSelector = 'input, textarea, select, [contenteditable="true"]';

const blobScales = [1, 1.08, 0.94] as const;
const blobDurations = [0, 0.1, 0.16] as const;
const blobEases = ['power3.out', 'power2.out', 'power2.out'] as const;

const DEFAULT_BORDER_RADIUS = '28% 34% 30% 38% / 34% 28% 38% 30%';
const LENS_BORDER_RADIUS = '22% 30% 24% 34% / 30% 22% 36% 26%';

const defaultGeometry: CursorGeometry = {
  width: DEFAULT_BLOB_SIZE,
  height: DEFAULT_BLOB_SIZE,
  borderRadius: DEFAULT_BORDER_RADIUS,
  label: '',
  mode: 'default',
  primaryOpacity: 0.92,
  secondaryOpacity: 0.24,
  tertiaryOpacity: 0.14,
  paintOpacity: 0,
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
  if (targetElement.closest('a, button')) return 'link';
  return 'default';
}

function resolveCursorGeometry(kind: CursorVisualMode, velocity: CursorVelocity): CursorGeometry {
  if (kind === 'lens') {
    const lens = getLensShape(velocity);
    return {
      width: lens.width,
      height: lens.height,
      borderRadius: LENS_BORDER_RADIUS,
      label: '',
      mode: 'lens',
      primaryOpacity: 0,
      secondaryOpacity: 0,
      tertiaryOpacity: 0,
      paintOpacity: 1,
    };
  }

  if (kind === 'project') {
    return {
      width: 120,
      height: 112,
      borderRadius: LENS_BORDER_RADIUS,
      label: 'VIEW CASE',
      mode: kind,
      primaryOpacity: 0.9,
      secondaryOpacity: 0.28,
      tertiaryOpacity: 0.16,
      paintOpacity: 0,
    };
  }

  if (kind === 'open') {
    return {
      ...defaultGeometry,
      width: 88,
      height: 82,
      borderRadius: LENS_BORDER_RADIUS,
      label: 'OPEN',
      mode: kind,
    };
  }

  if (kind === 'next' || kind === 'submit') {
    return {
      ...defaultGeometry,
      width: 96,
      height: 90,
      borderRadius: LENS_BORDER_RADIUS,
      label: kind === 'next' ? 'NEXT' : 'SEND',
      mode: kind,
    };
  }

  if (kind === 'link') {
    return {
      ...defaultGeometry,
      width: 68,
      height: 64,
      borderRadius: LENS_BORDER_RADIUS,
      label: '->',
      mode: kind,
    };
  }

  if (kind === 'input') {
    return {
      ...defaultGeometry,
      width: DEFAULT_BLOB_SIZE,
      height: DEFAULT_BLOB_SIZE,
      label: '',
      mode: kind,
      primaryOpacity: 0.28,
      secondaryOpacity: 0,
      tertiaryOpacity: 0,
    };
  }

  return { ...defaultGeometry, mode: kind };
}

function clearMask(mask: HTMLElement) {
  mask.dataset.maskState = 'inactive';
  mask.style.setProperty('--mask-x', '-1000px');
  mask.style.setProperty('--mask-y', '-1000px');
  mask.style.setProperty('--lens-width', `${DEFAULT_BLOB_SIZE}px`);
  mask.style.setProperty('--lens-height', `${DEFAULT_BLOB_SIZE}px`);
  mask.style.setProperty('--lens-half-width', `${DEFAULT_BLOB_SIZE / 2}px`);
  mask.style.setProperty('--lens-half-height', `${DEFAULT_BLOB_SIZE / 2}px`);
  mask.style.setProperty('--lens-radius', DEFAULT_BORDER_RADIUS);
  mask.style.setProperty('--mask-reveal-opacity', '0');
}

export default function CoordinateCursor({ mode }: CoordinateCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const cursorBlobsRef = useRef<Array<HTMLDivElement | null>>([]);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const livePointRef = useRef({ x: -100, y: -100 });
  const followerPointRef = useRef({ x: -100, y: -100 });
  const visualLagRef = useRef({ x: 0, y: 0 });
  const previousPointRef = useRef({ x: -100, y: -100, time: 0 });
  const velocityRef = useRef<CursorVelocity>({ x: 0, y: 0 });
  const maskBoundsRef = useRef<MaskBound[]>([]);
  const activeMaskRef = useRef<HTMLElement | null>(null);
  const phaseRef = useRef<CursorPhase>('default');
  const currentModeRef = useRef<CursorVisualMode>('default');
  const leaveTimerRef = useRef<number | null>(null);
  const reentryTimerRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const geometryTweenRef = useRef<gsap.core.Tween | null>(null);
  const scheduleRef = useRef<((point: PointerPoint) => void) | null>(null);
  const xSettersRef = useRef<Array<(value: number) => void>>([]);
  const ySettersRef = useRef<Array<(value: number) => void>>([]);
  const labelXSetterRef = useRef<((value: number) => void) | null>(null);
  const labelYSetterRef = useRef<((value: number) => void) | null>(null);
  const labelTextRef = useRef('');
  const geometryRef = useRef<GeometryState>({
    width: defaultGeometry.width,
    height: defaultGeometry.height,
    primaryOpacity: defaultGeometry.primaryOpacity,
    secondaryOpacity: defaultGeometry.secondaryOpacity,
    tertiaryOpacity: defaultGeometry.tertiaryOpacity,
    paintOpacity: defaultGeometry.paintOpacity,
  });

  const handlePointerPoint = useCallback((nextPoint: PointerPoint) => {
    scheduleRef.current?.(nextPoint);
  }, []);

  usePointerPosition(mode === 'full' ? handlePointerPoint : null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const labelNode = labelRef.current;
    if (!cursor || !labelNode || mode !== 'full') return undefined;
    const geometryState = geometryRef.current;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1100px)'
    );
    if (!finePointer.matches) return undefined;

    const cursorBlobs = cursorBlobsRef.current.filter((blob): blob is HTMLDivElement =>
      Boolean(blob)
    );

    gsap.set([...cursorBlobs, labelNode], {
      x: -100,
      y: -100,
      xPercent: -50,
      yPercent: -50,
    });

    xSettersRef.current = cursorBlobs.map((blob, index) =>
      gsap.quickTo(blob, 'x', {
        duration: blobDurations[index] ?? 0.12,
        ease: blobEases[index] ?? 'power2.out',
      })
    );
    ySettersRef.current = cursorBlobs.map((blob, index) =>
      gsap.quickTo(blob, 'y', {
        duration: blobDurations[index] ?? 0.12,
        ease: blobEases[index] ?? 'power2.out',
      })
    );
    labelXSetterRef.current = (value: number) => gsap.set(labelNode, { x: value });
    labelYSetterRef.current = (value: number) => gsap.set(labelNode, { y: value });

    const cancelLeaveTimer = () => {
      if (leaveTimerRef.current === null) return;
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    };

    const cancelReentryTimer = () => {
      if (reentryTimerRef.current === null) return;
      window.clearTimeout(reentryTimerRef.current);
      reentryTimerRef.current = null;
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

    const writeMask = (mask: HTMLElement | null) => {
      if (!mask) return;
      const rect = mask.getBoundingClientRect();
      const geometry = geometryRef.current;
      const lens = getLensShape(velocityRef.current);
      const x = followerPointRef.current.x + lens.offsetX - rect.left + MASK_OVERSCAN;
      const y = followerPointRef.current.y + lens.offsetY - rect.top + MASK_OVERSCAN;
      mask.style.setProperty('--mask-x', `${x}px`);
      mask.style.setProperty('--mask-y', `${y}px`);
      mask.style.setProperty('--lens-width', `${geometry.width}px`);
      mask.style.setProperty('--lens-height', `${geometry.height}px`);
      mask.style.setProperty('--lens-half-width', `${geometry.width / 2}px`);
      mask.style.setProperty('--lens-half-height', `${geometry.height / 2}px`);
      mask.style.setProperty('--lens-radius', LENS_BORDER_RADIUS);
      mask.style.setProperty('--mask-reveal-opacity', String(geometry.paintOpacity));
    };

    const writeGeometry = (geometry: CursorGeometry) => {
      cursor.dataset.cursorKind = geometry.mode;
      if (labelTextRef.current !== geometry.label) {
        labelTextRef.current = geometry.label;
        labelNode.textContent = geometry.label;
        gsap.to(labelNode, {
          opacity: geometry.label ? 1 : 0,
          duration: geometry.label ? 0.16 : 0.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      cursorBlobs.forEach((blob, index) => {
        const scale = blobScales[index] ?? 1;
        const stretchX = geometry.mode === 'lens' ? 0 : Math.min(12, Math.abs(visualLagRef.current.x) * 0.1);
        const stretchY = geometry.mode === 'lens' ? 0 : Math.min(9, Math.abs(visualLagRef.current.y) * 0.075);
        const opacity =
          index === 0
            ? geometryRef.current.primaryOpacity
            : index === 1
              ? geometryRef.current.secondaryOpacity
              : geometryRef.current.tertiaryOpacity;

        gsap.set(blob, {
          width: Math.max(2, geometryRef.current.width * scale + stretchX),
          height: Math.max(2, geometryRef.current.height * scale + stretchY),
          borderRadius: geometry.borderRadius,
          opacity: selectionActive() ? Math.min(opacity, 0.2) : opacity,
        });
      });

      writeMask(activeMaskRef.current);
    };

    const animateGeometry = (
      geometry: CursorGeometry,
      duration: number,
      phase: CursorPhase,
      onComplete?: () => void
    ) => {
      currentModeRef.current = geometry.mode;
      phaseRef.current = phase;
      cursor.dataset.cursorPhase = phase;
      geometryTweenRef.current?.kill();
      geometryTweenRef.current = gsap.to(geometryRef.current, {
        width: geometry.width,
        height: geometry.height,
        primaryOpacity: geometry.primaryOpacity,
        secondaryOpacity: geometry.secondaryOpacity,
        tertiaryOpacity: geometry.tertiaryOpacity,
        paintOpacity: geometry.paintOpacity,
        duration,
        ease: phase === 'shrinking' ? 'power2.out' : 'power3.out',
        overwrite: 'auto',
        onUpdate: () => writeGeometry(geometry),
        onComplete: () => {
          writeGeometry(geometry);
          onComplete?.();
        },
      });
      writeGeometry(geometry);
    };

    const moveVisuals = (x: number, y: number) => {
      cursorBlobs.forEach((blob, index) => {
        if (index === 0) {
          gsap.set(blob, { x, y });
          return;
        }
        xSettersRef.current[index]?.(x);
        ySettersRef.current[index]?.(y);
      });
      labelXSetterRef.current?.(x);
      labelYSetterRef.current?.(y);
      writeMask(activeMaskRef.current);
    };

    const activateMask = (headline: HTMLElement) => {
      cancelLeaveTimer();

      if (activeMaskRef.current && activeMaskRef.current !== headline) {
        clearMask(activeMaskRef.current);
      }

      cancelReentryTimer();
      activeMaskRef.current = headline;
      headline.dataset.maskState = phaseRef.current === 'lens' ? 'masked' : 'expanding';

      if (currentModeRef.current !== 'lens') {
        animateGeometry(resolveCursorGeometry('lens', velocityRef.current), LENS_EXPAND_DURATION, 'expanding', () => {
          if (activeMaskRef.current !== headline) return;
          phaseRef.current = 'lens';
          cursor.dataset.cursorPhase = 'lens';
          headline.dataset.maskState = 'masked';
        });
      } else {
        phaseRef.current = 'lens';
        cursor.dataset.cursorPhase = 'lens';
        headline.dataset.maskState = 'masked';
        writeGeometry(resolveCursorGeometry('lens', velocityRef.current));
      }
    };

    const startMaskExit = () => {
      const mask = activeMaskRef.current;
      if (!mask || phaseRef.current === 'shrinking') return;

      const target = document.elementFromPoint(livePointRef.current.x, livePointRef.current.y);
      const nextKind = resolveCursorKind(target instanceof Element ? target : null);
      const maskCollapseGeometry: CursorGeometry = {
        ...resolveCursorGeometry('default', velocityRef.current),
        width: DEFAULT_BLOB_SIZE,
        height: DEFAULT_BLOB_SIZE,
        borderRadius: DEFAULT_BORDER_RADIUS,
        paintOpacity: 0,
      };

      mask.dataset.maskState = 'returning';
      cancelReentryTimer();
      reentryTimerRef.current = window.setTimeout(() => {
        reentryTimerRef.current = null;
        cursor.dataset.cursorPhase = 'reentering';
      }, BLOB_REENTRY_DELAY);
      animateGeometry(maskCollapseGeometry, LENS_SHRINK_DURATION, 'shrinking', () => {
        if (activeMaskRef.current) {
          clearMask(activeMaskRef.current);
          activeMaskRef.current = null;
        }
        phaseRef.current = 'default';
        cursor.dataset.cursorPhase = 'default';
        const finalKind =
          nextKind === 'input' || nextKind === 'text' || selectionActive() ? 'default' : nextKind;
        const defaultCursorGeometry = resolveCursorGeometry('default', velocityRef.current);
        writeGeometry(defaultCursorGeometry);
        const finalGeometry = resolveCursorGeometry(finalKind, velocityRef.current);
        if (finalGeometry.mode !== 'default') {
          animateGeometry(finalGeometry, 0.18, 'default');
        }
      });
    };

    const scheduleMaskExit = () => {
      if (!activeMaskRef.current || leaveTimerRef.current !== null) return;
      leaveTimerRef.current = window.setTimeout(() => {
        leaveTimerRef.current = null;
        startMaskExit();
      }, MASK_LEAVE_GRACE);
    };

    const update = () => {
      const { x, y } = livePointRef.current;
      const follower = followerPointRef.current;
      follower.x += (x - follower.x) * FOLLOWER_EASE;
      follower.y += (y - follower.y) * FOLLOWER_EASE;
      visualLagRef.current = {
        x: x - follower.x,
        y: y - follower.y,
      };

      const target = document.elementFromPoint(x, y);
      const targetElement = target instanceof Element ? target : null;
      const hide = !targetElement || document.documentElement.dataset.routeTransition === 'active';
      const maskTarget = hide || selectionActive() ? null : getMaskLine(x, y, maskBoundsRef.current);

      cursor.dataset.cursorHidden = hide ? 'true' : 'false';
      document.documentElement.classList.toggle('custom-cursor-ready', !hide);
      moveVisuals(follower.x, follower.y);

      const modeGeometry = resolveCursorGeometry(currentModeRef.current, velocityRef.current);
      if (phaseRef.current === 'lens') {
        geometryRef.current.width = modeGeometry.width;
        geometryRef.current.height = modeGeometry.height;
        writeGeometry(modeGeometry);
      } else if (phaseRef.current === 'default') {
        writeGeometry(modeGeometry);
      }

      if (maskTarget) {
        activateMask(maskTarget.headline);
      } else if (activeMaskRef.current) {
        scheduleMaskExit();
      } else {
        const kind = selectionActive() ? 'default' : resolveCursorKind(targetElement);
        const geometry = resolveCursorGeometry(kind, velocityRef.current);
        if (geometry.mode !== currentModeRef.current) {
          animateGeometry(geometry, geometry.mode === 'default' ? 0.2 : 0.24, 'default');
        }
      }

      const stillSettling =
        Math.abs(visualLagRef.current.x) > FOLLOWER_EPSILON ||
        Math.abs(visualLagRef.current.y) > FOLLOWER_EPSILON;

      if (stillSettling) {
        frameRef.current = window.requestAnimationFrame(update);
        return;
      }

      frameRef.current = null;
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
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    const hide = () => {
      cursor.dataset.cursorHidden = 'true';
      if (activeMaskRef.current) startMaskExit();
    };

    refreshMaskBounds();
    writeGeometry(defaultGeometry);
    cursor.dataset.cursorPhase = 'default';
    document.documentElement.classList.add('custom-cursor-ready');
    window.addEventListener('scroll', refreshMaskBounds, { passive: true });
    window.addEventListener('resize', refreshMaskBounds);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('selectionchange', update);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      scheduleRef.current = null;
      cancelLeaveTimer();
      cancelReentryTimer();
      geometryTweenRef.current?.kill();
      window.removeEventListener('scroll', refreshMaskBounds);
      window.removeEventListener('resize', refreshMaskBounds);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('selectionchange', update);
      if (activeMaskRef.current) clearMask(activeMaskRef.current);
      gsap.killTweensOf([...cursorBlobs, labelNode, geometryState]);
      activeMaskRef.current = null;
      document.documentElement.classList.remove('custom-cursor-ready');
    };
  }, [mode]);

  if (mode !== 'full') return null;

  return (
    <div
      ref={cursorRef}
      className="coordinate-cursor"
      data-cursor-hidden="true"
      aria-hidden="true"
    >
      <svg className="coordinate-cursor__filter" aria-hidden="true">
        <filter id="coordinate-cursor-blob" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="7" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -7"
          />
        </filter>
      </svg>
      <div className="coordinate-cursor__blob-field">
        <div className="coordinate-cursor__trail-field">
          {[1, 2].map((index) => (
            <div
              key={index}
              ref={(node) => {
                cursorBlobsRef.current[index] = node;
              }}
              className="coordinate-cursor__blob coordinate-cursor__blob--trail"
            />
          ))}
        </div>
        <div
          ref={(node) => {
            cursorBlobsRef.current[0] = node;
          }}
          className="coordinate-cursor__blob coordinate-cursor__blob--primary"
        />
      </div>
      <span ref={labelRef} className="coordinate-cursor__label" />
    </div>
  );
}
