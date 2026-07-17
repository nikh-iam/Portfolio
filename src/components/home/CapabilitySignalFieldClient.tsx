'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { capabilities } from '@/data/capabilities';
import { projects } from '@/data/projects';
import type { Capability } from '@/data/types';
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

function groupByCategory(items: Capability[]) {
  return items.reduce<Record<string, Capability[]>>((groups, capability) => {
    groups[capability.category] = [...(groups[capability.category] ?? []), capability];
    return groups;
  }, {});
}

export default function CapabilitySignalFieldClient() {
  const fieldCapabilities = useMemo(
    () =>
      capabilities.filter((capability, index, list) => {
        return list.findIndex((item) => item.name === capability.name) === index;
      }),
    []
  );
  const [activeId, setActiveId] = useState(fieldCapabilities[0]?.id ?? '');
  const [expandedId, setExpandedId] = useState(fieldCapabilities[0]?.id ?? '');
  const activeCapability =
    fieldCapabilities.find((capability) => capability.id === activeId) ?? fieldCapabilities[0];
  const validProjects = useMemo(() => {
    const used = new Set<string>();
    return projects.map((project, index) => ({
      ...project,
      code: projectCode(project.shortTitle || project.title, used),
      x: 28 + (index * 56) / Math.max(projects.length - 1, 1),
    }));
  }, []);
  const grouped = groupByCategory(fieldCapabilities);

  const activeIndex = Math.max(
    fieldCapabilities.findIndex((capability) => capability.id === activeCapability?.id),
    0
  );
  const activeY = 18 + (activeIndex * 68) / Math.max(fieldCapabilities.length - 1, 1);
  const activeProjectSlugs = new Set(activeCapability?.projectSlugs ?? []);

  const selectCapability = (capability: Capability) => {
    setActiveId(capability.id);
    setExpandedId(capability.id);
  };

  return (
    <div className="capability-field">
      <div className="capability-field__desktop">
        <div className="capability-field__axis">
          <p className="metadata text-muted">Capabilities</p>
          <p className="metadata text-muted">Where was this used?</p>
        </div>

        <div className="capability-field__canvas">
          <svg className="capability-field__lines" viewBox="0 0 100 100" aria-hidden="true">
            {activeCapability?.projectSlugs.map((slug) => {
              const project = validProjects.find((item) => item.slug === slug);
              if (!project) return null;
              return (
                <line
                  key={slug}
                  x1="12"
                  y1={activeY}
                  x2={project.x}
                  y2="12"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          <div className="capability-field__projects">
            {validProjects.map((project) => {
              const related = activeProjectSlugs.has(project.slug);
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className={cn(
                    'capability-field__project',
                    related && 'capability-field__project--related'
                  )}
                  data-cursor="VIEW"
                >
                  <span>{project.code}</span>
                  <small>{project.shortTitle}</small>
                </Link>
              );
            })}
          </div>

          <div className="capability-field__nodes">
            {fieldCapabilities.map((capability, index) => {
              const active = activeCapability?.id === capability.id;
              const y = 18 + (index * 68) / Math.max(fieldCapabilities.length - 1, 1);
              return (
                <button
                  key={capability.id}
                  type="button"
                  className={cn('capability-field__node', active && 'is-active')}
                  style={{ top: `${y}%` }}
                  aria-pressed={active}
                  onClick={() => selectCapability(capability)}
                  onFocus={() => setActiveId(capability.id)}
                  onMouseEnter={() => setActiveId(capability.id)}
                >
                  <span>{capability.name}</span>
                  <small>{capability.category}</small>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="capability-field__readout" aria-live="polite">
          {activeCapability ? (
            <>
              <p className="metadata text-signal">{activeCapability.category}</p>
              <h3 className="heading-card mt-4">{activeCapability.name}</h3>
              <p className="body mt-4 text-muted">{activeCapability.summary}</p>
              <p className="metadata mt-8 text-muted">
                Used in / {activeCapability.projectSlugs.length.toString().padStart(2, '0')}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {activeCapability.projectSlugs.map((slug) => {
                  const project = getProject(slug);
                  if (!project) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="metadata border-t border-line pt-3 text-foreground hover:text-signal"
                      data-cursor="VIEW"
                    >
                      {project.shortTitle}
                    </Link>
                  );
                })}
              </div>
            </>
          ) : null}
        </aside>
      </div>

      <div className="capability-field__tablet">
        {Object.entries(grouped).map(([category, items]) => (
          <section key={category} className="border-t border-line py-5">
            <p className="metadata text-signal">{category}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {items.map((capability) => (
                <article key={capability.id}>
                  <h3 className="heading-card">{capability.name}</h3>
                  <p className="body mt-2 text-muted">{capability.summary}</p>
                  <p className="metadata mt-4 text-muted">
                    {capability.projectSlugs
                      .map((slug) => getProject(slug)?.shortTitle)
                      .filter(Boolean)
                      .join(' / ')}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="capability-field__mobile">
        {fieldCapabilities.map((capability) => {
          const expanded = expandedId === capability.id;
          return (
            <div key={capability.id} className="border-t border-line py-4">
              <button
                type="button"
                className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
                aria-expanded={expanded}
                onClick={() =>
                  setExpandedId((current) => (current === capability.id ? '' : capability.id))
                }
              >
                <span className="metadata text-foreground">{capability.name}</span>
                <span className="numeric-index">
                  {capability.projectSlugs.length.toString().padStart(2, '0')}
                </span>
              </button>
              {expanded ? (
                <div className="pt-4">
                  <p className="body text-muted">{capability.summary}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    {capability.projectSlugs.map((slug) => {
                      const project = getProject(slug);
                      if (!project) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/work/${slug}`}
                          className="metadata text-foreground underline decoration-line underline-offset-4"
                        >
                          {project.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
