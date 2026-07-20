'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useMotionMode } from '@/hooks/useMotionMode';

export type TerritoryBand = {
  index: string;
  title: string;
  statement: string;
  technologies: string[];
  projectCodes: string[];
};

type ProjectCodeMap = Record<string, { title: string; slug: string }>;

type TechnicalTerritoryClientProps = {
  bands: TerritoryBand[];
  projectsByCode: ProjectCodeMap;
};

export default function TechnicalTerritoryClient({
  bands,
  projectsByCode,
}: TechnicalTerritoryClientProps) {
  const { mode } = useMotionMode();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeTechnology, setActiveTechnology] = useState<string | null>(null);
  const [activeBand, setActiveBand] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== 'full') return undefined;
    const root = rootRef.current;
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
          .from('[data-territory-band]', {
            x: (index: number) => (index % 2 === 0 ? -36 : 36),
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power3.out',
          })
          .from(
            '[data-territory-tech]',
            {
              y: 12,
              opacity: 0,
              duration: 0.28,
              stagger: 0.012,
              ease: 'power3.out',
            },
            '-=0.36'
          )
          .from(
            '[data-territory-rule]',
            {
              scaleX: 0,
              transformOrigin: 'left',
              duration: 0.44,
              stagger: 0.05,
              ease: 'power3.out',
            },
            '-=0.36'
          );
      }, root);
      ScrollTrigger.refresh();
    });

    return () => context?.revert();
  }, [mode]);

  return (
    <div ref={rootRef} className="territory-bands" aria-label="Technical territory">
      {bands.map((band) => {
        const bandActive = activeBand === band.title;
        return (
          <section
            key={band.index}
            className="territory-band"
            data-territory-band
            data-active={bandActive ? 'true' : 'false'}
            onMouseEnter={() => setActiveBand(band.title)}
            onMouseLeave={() => {
              setActiveBand(null);
              setActiveTechnology(null);
            }}
            onFocus={() => setActiveBand(band.title)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setActiveBand(null);
                setActiveTechnology(null);
              }
            }}
          >
            <div className="territory-band__index metadata">{band.index}</div>
            <div className="territory-band__main">
              <h3 className="territory-band__title">{band.title}</h3>
              <div className="territory-band__technologies" aria-label={`${band.title} technologies`}>
                {band.technologies.map((technology) => (
                  <button
                    key={technology}
                    type="button"
                    className="territory-tech"
                    data-territory-tech
                    data-active={activeTechnology === technology ? 'true' : 'false'}
                    onMouseEnter={() => {
                      setActiveBand(band.title);
                      setActiveTechnology(technology);
                    }}
                    onFocus={() => {
                      setActiveBand(band.title);
                      setActiveTechnology(technology);
                    }}
                  >
                    {technology}
                  </button>
                ))}
              </div>
              <p className="territory-band__statement">{band.statement}</p>
            </div>
            <div className="territory-band__projects" aria-label={`${band.title} related projects`}>
              {band.projectCodes.map((code) => {
                const project = projectsByCode[code];
                return project ? (
                  <Link key={code} href={`/work/${project.slug}`} title={project.title}>
                    {code}
                  </Link>
                ) : (
                  <span key={code}>{code}</span>
                );
              })}
            </div>
            <div className="territory-band__rule" data-territory-rule />
          </section>
        );
      })}
    </div>
  );
}
