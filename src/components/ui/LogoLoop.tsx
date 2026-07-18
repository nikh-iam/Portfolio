'use client';

import {
  memo,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    __portfolioChecks?: {
      logoLoopTicks?: number;
      logoLoopStarts?: number;
      logoLoopStops?: number;
      lenisInstances?: number;
    };
  }
}

export type LogoNodeItem = {
  node: ReactNode;
  title: string;
  href?: string;
  ariaLabel?: string;
};

export type LogoImageItem = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt?: string;
  title?: string;
  href?: string;
};

export type LogoItem = LogoNodeItem | LogoImageItem;

type LogoLoopProps = {
  items: LogoItem[];
  ariaLabel: string;
  direction?: 'left' | 'right';
  speed?: number;
  hoverSpeed?: number;
  gap?: number;
  logoHeight?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  className?: string;
};

function isNodeItem(item: LogoItem): item is LogoNodeItem {
  return 'node' in item;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return reduced;
}

function LogoLoopItem({ item }: { item: LogoItem }) {
  const content = isNodeItem(item) ? (
    item.node
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.sizes}
      width={item.width}
      height={item.height}
      alt={item.alt ?? item.title ?? ''}
      loading="lazy"
    />
  );

  if (item.href) {
    return (
      <a
        className="logo-loop__item technology-loop-item"
        href={item.href}
        aria-label={(isNodeItem(item) ? item.ariaLabel : undefined) ?? item.title}
        data-cursor="link"
      >
        {content}
      </a>
    );
  }

  return (
    <span className="logo-loop__item technology-loop-item" title={item.title}>
      {content}
    </span>
  );
}

function LogoLoop({
  items,
  ariaLabel,
  direction = 'left',
  speed = 44,
  hoverSpeed = 10,
  gap = 24,
  logoHeight = 28,
  fadeOut = true,
  fadeOutColor = '#080808',
  className,
}: LogoLoopProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef(0);
  const sequenceSizeRef = useRef(0);
  const hoverRef = useRef(false);
  const viewportRef = useRef(false);
  const documentVisibleRef = useRef(true);
  const reduced = usePrefersReducedMotion();

  const style = useMemo(
    () =>
      ({
        '--logo-loop-gap': `${gap}px`,
        '--logo-loop-height': `${logoHeight}px`,
        '--logo-loop-fade-color': fadeOutColor,
      }) as CSSProperties,
    [fadeOutColor, gap, logoHeight]
  );

  useEffect(() => {
    const root = rootRef.current;
    const sequence = sequenceRef.current;
    if (!root || !sequence) return undefined;

    const syncSize = () => {
      sequenceSizeRef.current = sequence.scrollWidth + gap;
      if (direction === 'right' && offsetRef.current === 0 && sequenceSizeRef.current > 0) {
        offsetRef.current = -sequenceSizeRef.current;
        trackRef.current?.style.setProperty(
          'transform',
          `translate3d(${offsetRef.current}px, 0, 0)`
        );
      }
    };

    const observer = new ResizeObserver(syncSize);
    observer.observe(sequence);
    syncSize();

    return () => observer.disconnect();
  }, [direction, gap, items]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return undefined;

    const stop = () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      lastTimeRef.current = 0;
      window.__portfolioChecks = window.__portfolioChecks ?? {};
      window.__portfolioChecks.logoLoopStops = (window.__portfolioChecks.logoLoopStops ?? 0) + 1;
    };

    const shouldRun = () =>
      viewportRef.current &&
      documentVisibleRef.current &&
      !reduced &&
      sequenceSizeRef.current > 0 &&
      items.length > 0;

    const tick = (time: number) => {
      if (!shouldRun()) {
        stop();
        return;
      }

      if (!lastTimeRef.current) lastTimeRef.current = time;
      const delta = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;
      window.__portfolioChecks = window.__portfolioChecks ?? {};
      window.__portfolioChecks.logoLoopTicks = (window.__portfolioChecks.logoLoopTicks ?? 0) + 1;

      const currentSpeed = hoverRef.current ? hoverSpeed : speed;
      const size = sequenceSizeRef.current;
      if (direction === 'left') {
        offsetRef.current -= currentSpeed * delta;
        if (offsetRef.current <= -size) offsetRef.current += size;
      } else {
        if (offsetRef.current >= 0) offsetRef.current -= size;
        offsetRef.current += currentSpeed * delta;
        if (offsetRef.current >= 0) offsetRef.current -= size;
      }
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      frameRef.current = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (frameRef.current !== null || !shouldRun()) return;
      window.__portfolioChecks = window.__portfolioChecks ?? {};
      window.__portfolioChecks.logoLoopStarts = (window.__portfolioChecks.logoLoopStarts ?? 0) + 1;
      frameRef.current = window.requestAnimationFrame(tick);
    };

    const checkViewport = () => {
      const rect = root.getBoundingClientRect();
      if (sequenceRef.current && rect.width > 0) {
        sequenceSizeRef.current = sequenceRef.current.scrollWidth + gap;
        if (direction === 'right' && offsetRef.current === 0 && sequenceSizeRef.current > 0) {
          offsetRef.current = -sequenceSizeRef.current;
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
      viewportRef.current = rect.bottom >= 0 && rect.top <= window.innerHeight && rect.width > 0;
      if (viewportRef.current) start();
      else stop();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        viewportRef.current = Boolean(entry?.isIntersecting);
        if (viewportRef.current) start();
        else stop();
      },
      { threshold: 0.01 }
    );

    const onVisibility = () => {
      documentVisibleRef.current = document.visibilityState === 'visible';
      if (documentVisibleRef.current) start();
      else stop();
    };

    const onEnter = () => {
      hoverRef.current = true;
    };
    const onLeave = () => {
      hoverRef.current = false;
    };

    io.observe(root);
    const modeObserver = new MutationObserver(checkViewport);
    modeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion-mode'],
    });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('scroll', checkViewport, { passive: true });
    window.addEventListener('resize', checkViewport);
    root.addEventListener('mouseenter', onEnter);
    root.addEventListener('mouseleave', onLeave);

    checkViewport();
    if (reduced) stop();
    else start();

    return () => {
      stop();
      io.disconnect();
      modeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', checkViewport);
      window.removeEventListener('resize', checkViewport);
      root.removeEventListener('mouseenter', onEnter);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [direction, gap, hoverSpeed, items.length, reduced, speed]);

  if (reduced) {
    return (
      <div
        ref={rootRef}
        className={cn('logo-loop logo-loop--static', className)}
        style={style}
        aria-label={ariaLabel}
      >
        {items.map((item) => (
          <LogoLoopItem key={item.title} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={cn('logo-loop', fadeOut && 'logo-loop--fade', className)}
      style={style}
      aria-label={ariaLabel}
      data-direction={direction}
    >
      <div ref={trackRef} className="logo-loop__track">
        <div ref={sequenceRef} className="logo-loop__sequence">
          {items.map((item) => (
            <LogoLoopItem key={item.title} item={item} />
          ))}
        </div>
        <div className="logo-loop__sequence" aria-hidden="true">
          {items.map((item) => (
            <LogoLoopItem key={`duplicate-${item.title}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(LogoLoop);
