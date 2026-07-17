'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { skillGroups, skills, type PortfolioSkill } from '@/data/skills';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

function projectCode(slug: string) {
  const project = getProject(slug);
  const source = project?.shortTitle || project?.title || slug;
  const words = source
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2);
  return `${words[0]?.[0] ?? 'S'}${words[1]?.[0] ?? words[0]?.[1] ?? 'Y'}`.toUpperCase();
}

export default function EngineeringSkillsArchiveClient() {
  const [hoveredId, setHoveredId] = useState(skills[0]?.id ?? '');
  const [lockedId, setLockedId] = useState('');
  const selectedSkill = useMemo(
    () => skills.find((item) => item.id === (lockedId || hoveredId)) ?? skills[0],
    [hoveredId, lockedId]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLockedId('');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectSkill = (skill: PortfolioSkill) => {
    setHoveredId(skill.id);
    setLockedId((current) => (current === skill.id ? '' : skill.id));
  };

  return (
    <div className="skills-archive">
      <div className="skills-archive__rows">
        {skillGroups.map((group) => (
          <section
            key={group.title}
            className="skills-archive__group"
            aria-labelledby={group.index}
          >
            <div>
              <p id={group.index} className="numeric-index text-signal">
                {group.index}
              </p>
              <h3 className="metadata mt-2 text-muted">{group.title}</h3>
            </div>
            <div className="skills-archive__list">
              {group.skills.map((skill) => {
                const active = selectedSkill?.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={cn('skills-archive__skill', active && 'is-active')}
                    aria-pressed={lockedId === skill.id}
                    onMouseEnter={() => setHoveredId(skill.id)}
                    onFocus={() => setHoveredId(skill.id)}
                    onClick={() => selectSkill(skill)}
                  >
                    <span>{skill.name}</span>
                    <em>{skill.summary}</em>
                    <small>{skill.projectSlugs.length} systems</small>
                  </button>
                );
              })}
            </div>
            <div className="skills-archive__inline">
              {group.skills.map((skill) =>
                selectedSkill?.id === skill.id ? (
                  <SkillEvidence key={skill.id} skill={skill} compact />
                ) : null
              )}
            </div>
          </section>
        ))}
      </div>

      <aside className="skills-archive__readout" aria-live="polite">
        {selectedSkill ? <SkillEvidence skill={selectedSkill} /> : null}
      </aside>
    </div>
  );
}

function SkillEvidence({ skill, compact = false }: { skill: PortfolioSkill; compact?: boolean }) {
  return (
    <div className={compact ? 'skills-archive__evidence is-compact' : 'skills-archive__evidence'}>
      <p className="metadata text-signal">{skill.name}</p>
      <p className="body mt-3 text-muted">{skill.summary}</p>
      <div className="mt-5">
        <p className="metadata text-muted">Used in</p>
        <div className="mt-3 flex flex-col gap-2">
          {skill.projectSlugs.map((slug) => {
            const project = getProject(slug);
            if (!project) return null;
            return (
              <Link
                key={slug}
                href={`/work/${slug}`}
                className="skills-archive__project"
                data-cursor="project"
              >
                <span>{projectCode(slug)}</span>
                <strong>{project.shortTitle}</strong>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
