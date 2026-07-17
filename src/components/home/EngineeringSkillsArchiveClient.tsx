'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { skillGroups, skills, type PortfolioSkill } from '@/data/skills';
import { projects } from '@/data/projects';
import { useMotionMode } from '@/hooks/useMotionMode';
import { STAGGER_ITEM_DELAY, STAGGER_ITEM_DURATION, motionEase } from '@/lib/motion';
import SkillSignalRow from './SkillSignalRow';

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
  const { mode } = useMotionMode();
  const flatSkills = useMemo(
    () =>
      skillGroups.flatMap((group) =>
        group.skills.map((skill) => ({
          group,
          skill,
        }))
      ),
    []
  );
  const [hoveredId, setHoveredId] = useState('');
  const [lockedId, setLockedId] = useState('');
  const [mounted, setMounted] = useState(false);
  const selectedSkill = useMemo(
    () => skills.find((item) => item.id === (lockedId || hoveredId)) ?? null,
    [hoveredId, lockedId]
  );

  useEffect(() => {
    setMounted(true);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLockedId('');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const engageSkill = (skill: PortfolioSkill) => {
    setHoveredId(skill.id);
  };

  const selectSkill = (skill: PortfolioSkill) => {
    engageSkill(skill);
    setLockedId((current) => (current === skill.id ? '' : skill.id));
  };

  return (
    <div className="skills-archive">
      <div className="skills-archive__list" aria-label="Engineering skills">
        {flatSkills.map(({ group, skill }) => {
          const active = selectedSkill?.id === skill.id;
          const locked = lockedId === skill.id;
          return (
            <SkillSignalRow
              key={skill.id}
              skill={skill}
              category={group.title}
              active={active}
              locked={locked}
              mode={mode}
              projectCodes={skill.projectSlugs.map(projectCode)}
              onEngage={engageSkill}
              onSelect={selectSkill}
            />
          );
        })}
      </div>

      <aside className="skills-archive__readout" aria-live="polite">
        {selectedSkill ? (
          <SkillEvidence
            key={selectedSkill.id}
            skill={selectedSkill}
            mode={mode}
            mounted={mounted}
          />
        ) : (
          <div className="skills-archive__evidence">
            <p className="metadata text-signal">Select a skill</p>
            <p className="body mt-3 text-muted">
              Hover, focus, or lock a row to inspect where that capability is used.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

function SkillEvidence({
  skill,
  compact = false,
  mode,
  mounted,
}: {
  skill: PortfolioSkill;
  compact?: boolean;
  mode: ReturnType<typeof useMotionMode>['mode'];
  mounted: boolean;
}) {
  const animated = mounted && mode === 'full';
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: STAGGER_ITEM_DELAY,
      },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: STAGGER_ITEM_DURATION, ease: motionEase },
    },
  };

  return (
    <motion.div
      className={compact ? 'skills-archive__evidence is-compact' : 'skills-archive__evidence'}
      variants={container}
      initial={animated ? 'hidden' : false}
      animate="show"
    >
      <motion.p variants={item} className="metadata text-signal">
        {skill.name}
      </motion.p>
      <motion.p variants={item} className="metadata mt-4 text-muted">
        Used for
      </motion.p>
      <motion.p variants={item} className="body mt-3 text-muted">
        {skill.summary}
      </motion.p>
      <motion.div variants={item} className="mt-5">
        <p className="metadata text-muted">Systems</p>
        <div className="skills-archive__project-list mt-3 flex flex-col gap-2">
          {skill.projectSlugs.map((slug) => {
            const project = getProject(slug);
            if (!project) return null;
            return (
              <motion.div variants={item} key={slug}>
                <Link
                  href={`/work/${slug}`}
                  className="skills-archive__project"
                  data-cursor="project"
                >
                  <span>{projectCode(slug)}</span>
                  <strong>{project.shortTitle}</strong>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
