'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { capabilities } from '@/data/capabilities';
import { projects } from '@/data/projects';
import type { Capability, CapabilityCategory } from '@/data/types';
import { cn } from '@/lib/utils';

const categories: CapabilityCategory[] = [
  'System Design',
  'Backend',
  'Cloud',
  'Security',
  'Medical Imaging',
  'Applied AI',
];

function getProjectTitle(slug: string) {
  return projects.find((project) => project.slug === slug)?.shortTitle ?? slug;
}

export default function CapabilityMatrixClient() {
  const [activeId, setActiveId] = useState<string | null>(capabilities[0]?.id ?? null);
  const activeCapability = capabilities.find((capability) => capability.id === activeId);
  const featuredCapabilities = useMemo(
    () => capabilities.filter((capability) => capability.featured),
    []
  );
  const matrixCapabilities = featuredCapabilities.length ? featuredCapabilities : capabilities;

  const selectCapability = (capability: Capability) => {
    setActiveId((current) => (current === capability.id ? null : capability.id));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="overflow-hidden border border-line">
        <div className="hidden grid-cols-6 border-b border-line lg:grid">
          {categories.map((category) => (
            <p
              key={category}
              className="metadata border-r border-line p-3 text-muted last:border-r-0"
            >
              {category}
            </p>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6">
          {categories.map((category) => {
            const categoryCapabilities = matrixCapabilities.filter(
              (capability) => capability.category === category
            );

            return (
              <div
                key={category}
                className="border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <p className="metadata border-b border-line p-3 text-muted lg:hidden">{category}</p>
                <div className="divide-y divide-line">
                  {categoryCapabilities.length ? (
                    categoryCapabilities.map((capability) => {
                      const active = activeId === capability.id;
                      const dimmed = Boolean(activeId && !active);

                      return (
                        <button
                          key={capability.id}
                          type="button"
                          className={cn(
                            'min-h-24 w-full p-3 text-left transition-colors duration-200',
                            active && 'bg-signal text-background',
                            dimmed && 'text-muted opacity-55',
                            !active && 'hover:bg-surface'
                          )}
                          aria-expanded={active}
                          onClick={() => selectCapability(capability)}
                          onFocus={() => setActiveId(capability.id)}
                          onMouseEnter={() => setActiveId(capability.id)}
                        >
                          <span className="metadata block">{capability.name}</span>
                          <span className="mt-3 block text-sm leading-snug">
                            {capability.projectSlugs.length} system
                            {capability.projectSlugs.length === 1 ? '' : 's'}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <p className="metadata p-3 text-muted">Mapped later</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside className="border border-line p-5" aria-live="polite">
        {activeCapability ? (
          <>
            <p className="metadata text-signal">{activeCapability.category}</p>
            <h3 className="heading-card mt-4">{activeCapability.name}</h3>
            <p className="body mt-4 text-muted">{activeCapability.summary}</p>
            <div className="mt-8">
              <p className="metadata text-muted">Used in</p>
              <div className="mt-3 flex flex-col gap-2">
                {activeCapability.projectSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/work/${slug}`}
                    className="metadata border-t border-line pt-3 text-foreground hover:text-signal"
                  >
                    {getProjectTitle(slug)}
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p className="body text-muted">Select a capability to see where it appears.</p>
        )}
      </aside>
    </div>
  );
}
