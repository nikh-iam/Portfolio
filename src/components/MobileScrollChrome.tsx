'use client';

import { useEffect } from 'react';

const MOBILE_QUERY = '(max-width: 767px)';
const PAGE_END_THRESHOLD_PX = 4;
const TOP_REVEAL_THRESHOLD_PX = 12;
const TAP_MOVE_THRESHOLD_PX = 10;

export default function MobileScrollChrome() {
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const root = document.documentElement;
    let frame = 0;
    let hidden = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartedHidden = false;
    let lastScrollY = window.scrollY;

    const isAtPageEnd = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const pageHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );

      return pageHeight - scrollBottom <= PAGE_END_THRESHOLD_PX;
    };

    const setHidden = (nextHidden: boolean) => {
      hidden = nextHidden;
      root.dataset.scrollFocus = nextHidden ? 'on' : 'off';
    };

    const isInteractiveTarget = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest(
          'a, button, input, textarea, select, [role="button"], .report-modal-wrap, .settings-popover'
        )
      );

    const updateChrome = () => {
      const now = performance.now();
      // throttle updates to ~20-30fps
      const minTime = 1000 / 30;
      if (now - frame < minTime) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (!media.matches) {
          setHidden(false);
          return;
        }

        const currentScrollY = window.scrollY;
        const isPastTop = window.scrollY > TOP_REVEAL_THRESHOLD_PX;
        if (!isPastTop || isAtPageEnd()) {
          setHidden(false);
          lastScrollY = currentScrollY;
          return;
        }

        if (currentScrollY !== lastScrollY) {
          lastScrollY = currentScrollY;
        }
        setHidden(true);
      });
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (!media.matches || isInteractiveTarget(event.target)) {
        return;
      }

      const touch = event.touches[0];
      if (!touch) return;

      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartedHidden = hidden;

      if (!hidden) setHidden(true);
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (!media.matches || isInteractiveTarget(event.target)) {
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) return;

      const moved = Math.hypot(touch.clientX - touchStartX, touch.clientY - touchStartY);

      if (touchStartedHidden && moved <= TAP_MOVE_THRESHOLD_PX) {
        setHidden(false);
      }
    };

    const handleMediaChange = () => {
      if (!media.matches) {
        setHidden(false);
      }
      updateChrome();
    };

    setHidden(false);
    window.addEventListener('scroll', updateChrome, { passive: true });
    window.addEventListener('wheel', updateChrome, { passive: true });
    window.addEventListener('resize', handleMediaChange, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    media.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('scroll', updateChrome);
      window.removeEventListener('wheel', updateChrome);
      window.removeEventListener('resize', handleMediaChange);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      media.removeEventListener('change', handleMediaChange);
      window.cancelAnimationFrame(frame);
      delete root.dataset.scrollFocus;
    };
  }, []);

  return null;
}
