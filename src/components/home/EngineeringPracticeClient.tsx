'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { PracticeArea } from './EngineeringPractice';
import { useMotionMode } from '@/hooks/useMotionMode';

type EngineeringPracticeClientProps = {
  areas: readonly PracticeArea[];
};

const boundaryNodes = ['CLIENT', 'API', 'AUTH', 'WORKFLOW', 'STORAGE', 'REVIEW'] as const;
const nodeCoordinates: Record<(typeof boundaryNodes)[number], { x: number; y: number }> = {
  CLIENT: { x: 8, y: 52 },
  API: { x: 23, y: 36 },
  AUTH: { x: 38, y: 57 },
  WORKFLOW: { x: 56, y: 36 },
  STORAGE: { x: 73, y: 58 },
  REVIEW: { x: 91, y: 42 },
};

const basePath = 'M8 52 C18 37 26 34 38 57 S55 37 73 58 S84 50 91 42';

function getActivePath(area: PracticeArea) {
  if (area.id === 'backend') return ['API', 'AUTH', 'WORKFLOW'];
  if (area.id === 'imaging') return ['CLIENT', 'API', 'WORKFLOW', 'STORAGE', 'REVIEW'];
  if (area.id === 'cloud') return ['API', 'WORKFLOW', 'STORAGE'];
  return ['CLIENT', 'WORKFLOW', 'REVIEW'];
}

function getActivePathD(area: PracticeArea) {
  if (area.id === 'backend') return 'M23 36 C30 42 32 55 38 57 S50 42 56 36';
  if (area.id === 'imaging') return basePath;
  if (area.id === 'cloud') return 'M23 36 C36 28 47 29 56 36 S67 49 73 58';
  return 'M8 52 C28 20 67 22 91 42';
}

export default function EngineeringPracticeClient({ areas }: EngineeringPracticeClientProps) {
  const { mode } = useMotionMode();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<PracticeArea['id']>(areas[0]?.id ?? 'backend');
  const [lockedId, setLockedId] = useState<PracticeArea['id'] | null>(null);
  const activeArea = useMemo(
    () => areas.find((area) => area.id === (lockedId ?? activeId)) ?? areas[0],
    [activeId, areas, lockedId]
  );
  const activePath = activeArea ? getActivePath(activeArea) : [];
  const activePathD = activeArea ? getActivePathD(activeArea) : basePath;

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
          )
          .from(
            '[data-practice-path]',
            {
              strokeDashoffset: 1,
              duration: 0.78,
              stagger: 0.04,
              ease: 'power3.out',
            },
            '-=0.28'
          )
          .from(
            '[data-practice-node]',
            {
              scale: 0.84,
              opacity: 0,
              duration: 0.34,
              stagger: 0.035,
              transformOrigin: 'center',
              ease: 'power3.out',
            },
            '-=0.48'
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

      <div className="practice-visual" aria-hidden="true">
        <svg viewBox="0 0 100 72" role="img" focusable="false">
          <path
            data-practice-path
            className="practice-visual__path practice-visual__path--base"
            d={basePath}
            pathLength="1"
          />
          <path
            data-practice-path
            className="practice-visual__path practice-visual__path--active"
            d={activePathD}
            pathLength="1"
          />
          {boundaryNodes.map((node) => {
            const point = nodeCoordinates[node];
            const active = activePath.includes(node);
            return (
              <g key={node} data-practice-node data-active={active ? 'true' : 'false'}>
                <circle cx={point.x} cy={point.y} r={active ? 1.5 : 1.05} />
                <text x={point.x} y={point.y - 4}>
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="practice-visual__readout metadata">
          <span>Active boundary</span>
          <span>{activeArea?.nodes.join(' / ')}</span>
        </div>
      </div>
    </div>
  );
}
