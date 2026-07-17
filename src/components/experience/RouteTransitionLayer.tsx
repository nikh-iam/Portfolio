'use client';

import { usePathname, useRouter } from 'next/navigation';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motionThemes, type MotionMode, type MotionTheme } from '@/lib/gridAnomaly';

type RouteTransitionLayerProps = {
  mode: MotionMode;
};

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function getCurrentTheme(): MotionTheme {
  const value = document.querySelector('main')?.getAttribute('data-motion-theme');
  return value === 'clinical' || value === 'signal' || value === 'inference' || value === 'archive'
    ? value
    : 'system';
}

export default function RouteTransitionLayer({ mode }: RouteTransitionLayerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [theme, setTheme] = useState<MotionTheme>('system');
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(
      () => {
        setActive(false);
        document.documentElement.dataset.routeTransition = 'idle';
      },
      mode === 'full' ? 560 : 140
    );
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [pathname, mode]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (mode === 'static' || isModifiedClick(event)) return;
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target || target.download || target.dataset.noTransition === 'true') return;

      const url = new URL(target.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      setTheme(getCurrentTheme());
      setActive(true);
      document.documentElement.dataset.routeTransition = 'active';
      const delay = mode === 'full' ? 100 : 20;
      window.setTimeout(() => {
        router.push(`${url.pathname}${url.search}${url.hash}`);
      }, delay);
    };

    const handlePop = () => {
      if (mode === 'static') return;
      setTheme(getCurrentTheme());
      setActive(true);
      document.documentElement.dataset.routeTransition = 'active';
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handlePop);
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handlePop);
    };
  }, [mode, router]);

  if (mode === 'static') return null;

  return (
    <div
      className={`route-grid-transition ${active ? 'is-active' : ''}`}
      data-route-mode={mode}
      style={
        {
          '--route-duration': `${mode === 'full' ? motionThemes[theme].transitionDuration : 180}ms`,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <span key={index} style={{ transitionDelay: `${index * 18}ms` }} />
      ))}
    </div>
  );
}
