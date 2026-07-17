'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { engineeringDomains, type EngineeringDomain } from '@/data/domains';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';

function projectCode(title: string, used: Set<string>) {
  const words = title
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(
      (word) => word.length > 2 && !['and', 'the', 'for', 'with'].includes(word.toLowerCase())
    );
  const base = (words[0]?.[0] ?? 'S') + (words[1]?.[0] ?? words[0]?.[1] ?? 'Y');
  let code = base.toUpperCase();
  let suffix = 2;
  while (used.has(code)) {
    code = `${base.toUpperCase()}${suffix}`;
    suffix += 1;
  }
  used.add(code);
  return code;
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export default function DomainOperatingMapClient() {
  const [hoveredId, setHoveredId] = useState(engineeringDomains[0]?.id ?? '');
  const [lockedId, setLockedId] = useState('');
  const activeDomain =
    engineeringDomains.find((domain) => domain.id === (lockedId || hoveredId)) ??
    engineeringDomains[0];
  const activeProjectSlugs = new Set(activeDomain?.projectSlugs ?? []);
  const projectNodes = useMemo(() => {
    const used = new Set<string>();
    return projects.map((project, index) => ({
      ...project,
      code: projectCode(project.shortTitle || project.title, used),
      x: 16 + (index * 68) / Math.max(projects.length - 1, 1),
    }));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLockedId('');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectDomain = (domain: EngineeringDomain) => {
    setHoveredId(domain.id);
    setLockedId((current) => (current === domain.id ? '' : domain.id));
  };

  return (
    <div className="domain-map">
      <div className="domain-map__desktop">
        <div className="domain-map__field">
          <svg className="domain-map__lines" viewBox="0 0 100 100" aria-hidden="true">
            {engineeringDomains.map((domain) => {
              const active = activeDomain?.id === domain.id;
              return (
                <line
                  key={domain.id}
                  x1="50"
                  y1="50"
                  x2={domain.desktopPosition.x}
                  y2={domain.desktopPosition.y}
                  className={active ? 'is-active' : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          <div className="domain-map__center">
            <span>Systems</span>
            <span>Engineering</span>
          </div>

          {engineeringDomains.map((domain) => {
            const active = activeDomain?.id === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                className={cn(
                  'domain-map__node',
                  active && 'is-active',
                  lockedId === domain.id && 'is-locked'
                )}
                style={{
                  left: `${domain.desktopPosition.x}%`,
                  top: `${domain.desktopPosition.y}%`,
                }}
                aria-pressed={lockedId === domain.id}
                onMouseEnter={() => setHoveredId(domain.id)}
                onFocus={() => setHoveredId(domain.id)}
                onClick={() => selectDomain(domain)}
              >
                <span>{domain.index}</span>
                <strong>{domain.title}</strong>
              </button>
            );
          })}

          <div className="domain-map__projects">
            {projectNodes.map((project) => {
              const related = activeProjectSlugs.has(project.slug);
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className={cn('domain-map__project', related && 'is-related')}
                  style={{ left: `${project.x}%` }}
                  data-cursor="project"
                >
                  <span>{project.code}</span>
                  <small>{project.shortTitle}</small>
                </Link>
              );
            })}
          </div>
        </div>

        <aside className="domain-map__readout" aria-live="polite">
          {activeDomain ? (
            <>
              <p className="metadata text-signal">
                {activeDomain.index} / {activeDomain.title}
              </p>
              <h3 className="heading-card mt-4">{activeDomain.statement}</h3>
              <div className="mt-8">
                <p className="metadata text-muted">Responsibilities</p>
                <ul className="body mt-3 space-y-2 text-muted">
                  {activeDomain.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <p className="metadata text-muted">Technologies</p>
                <p className="body mt-3 text-foreground">{activeDomain.technologies.join(' / ')}</p>
              </div>
              <div className="mt-8">
                <p className="metadata text-muted">Related systems</p>
                <div className="mt-3 flex flex-col gap-2">
                  {activeDomain.projectSlugs.map((slug) => {
                    const project = getProject(slug);
                    if (!project) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/work/${slug}`}
                        className="metadata border-t border-line pt-3 text-foreground hover:text-signal"
                        data-cursor="project"
                      >
                        {project.shortTitle}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}
        </aside>
      </div>

      <div className="domain-map__tablet">
        {engineeringDomains.map((domain) => {
          const active = activeDomain?.id === domain.id;
          return (
            <article
              key={domain.id}
              className={cn('domain-map__tablet-item', active && 'is-active')}
            >
              <button
                type="button"
                className="grid w-full gap-4 text-left md:grid-cols-[4rem_1fr]"
                aria-pressed={lockedId === domain.id}
                onClick={() => selectDomain(domain)}
                onFocus={() => setHoveredId(domain.id)}
              >
                <span className="numeric-index">{domain.index}</span>
                <span>
                  <strong className="heading-card block">{domain.title}</strong>
                  <span className="body mt-2 block text-muted">{domain.statement}</span>
                </span>
              </button>
              {active ? (
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <p className="body text-muted">{domain.responsibilities.join(' ')}</p>
                  <p className="metadata text-foreground">{domain.technologies.join(' / ')}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="domain-map__mobile">
        {engineeringDomains.map((domain) => {
          const expanded = activeDomain?.id === domain.id;
          return (
            <article key={domain.id} className="border-t border-line py-5">
              <button
                type="button"
                className="flex min-h-11 w-full items-start justify-between gap-4 text-left"
                aria-expanded={expanded}
                onClick={() => selectDomain(domain)}
              >
                <span>
                  <span className="numeric-index block">{domain.index}</span>
                  <strong className="heading-card mt-2 block">{domain.title}</strong>
                </span>
                <span className="metadata text-muted">{domain.projectSlugs.length} systems</span>
              </button>
              <p className="body mt-4 text-muted">{domain.statement}</p>
              {expanded ? (
                <div className="mt-5">
                  <p className="metadata text-foreground">{domain.technologies.join(' / ')}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    {domain.projectSlugs.map((slug) => {
                      const project = getProject(slug);
                      if (!project) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/work/${slug}`}
                          className="metadata text-foreground underline decoration-line underline-offset-4"
                          data-cursor="project"
                        >
                          {project.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
