'use client';

import { useEffect, useRef, useState } from 'react';
import type { PracticeArea } from './EngineeringPractice';
import { useMotionMode } from '@/hooks/useMotionMode';

type EngineeringPracticeClientProps = {
  areas: readonly PracticeArea[];
};

export default function EngineeringPracticeClient({ areas }: EngineeringPracticeClientProps) {
  const { mode } = useMotionMode();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<PracticeArea['id']>(areas[0]?.id ?? 'backend');
  const [lockedId, setLockedId] = useState<PracticeArea['id'] | null>(null);

  useEffect(() => {
    if (mode !== 'full') return undefined;
    const root = sectionRef.current;
    if (!root) return undefined;

    let context: { revert: () => void } | undefined;

    import('@/lib/gsap').then(({ getGsap }) => {
      if (!root.isConnected) return;
      const { gsap, ScrollTrigger } = getGsap();
      context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            once: true,
          },
        });

        timeline
          .from('[data-practice-headline] .signal-headline__line', {
            yPercent: 108,
            opacity: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: 'power4.out',
          })
          .from(
            '[data-practice-row]',
            {
              y: 18,
              opacity: 0,
              duration: 0.46,
              stagger: 0.07,
              ease: 'power3.out',
            },
            '-=0.38'
          );
      }, root);
      ScrollTrigger.refresh();
    });

    return () => context?.revert();
  }, [mode]);

  useEffect(() => {
    const clearLock = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLockedId(null);
    };
    window.addEventListener('keydown', clearLock);
    return () => window.removeEventListener('keydown', clearLock);
  }, []);

  return (
    <div ref={sectionRef} className="engineering-practice__client">
      <div className="engineering-practice__rows" aria-label="Engineering practice areas">
        {areas.map((area) => {
          const selected = area.id === (lockedId ?? activeId);
          return (
            <button
              key={area.id}
              type="button"
              className="practice-row"
              data-practice-row
              data-active={selected ? 'true' : 'false'}
              aria-pressed={lockedId === area.id}
              onMouseEnter={() => setActiveId(area.id)}
              onFocus={() => setActiveId(area.id)}
              onClick={() => setLockedId((current) => (current === area.id ? null : area.id))}
            >
              <span className="practice-row__index">{area.index}</span>
              <span className="practice-row__body">
                <span className="practice-row__title">{area.title}</span>
                <span className="practice-row__description">{area.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
