'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';
import { getFieldBend } from '@/lib/fieldResponse';
import { usePointerPosition, type PointerPoint } from '@/hooks/usePointerPosition';
import type { PortfolioSkill } from '@/data/skills';
import { cn } from '@/lib/utils';

type SkillSignalRowProps = {
  skill: PortfolioSkill;
  category: string;
  active: boolean;
  locked: boolean;
  mode: MotionMode;
  projectCodes: string[];
  onEngage: (skill: PortfolioSkill) => void;
  onSelect: (skill: PortfolioSkill) => void;
};

const baselineY = 32;
const fieldRadius = 220;
const maxShift = 11;

function getBaselinePath(localX = 50, bend = 0) {
  return `M0 ${baselineY} C ${localX * 0.45} ${baselineY + bend}, ${localX * 0.72} ${
    baselineY + bend
  }, 100 ${baselineY}`;
}

function getConnectionPath(index: number, total: number, localX = 50, bend = 0) {
  const spacing = total > 1 ? 52 / (total - 1) : 0;
  const targetX = total > 1 ? 56 + spacing * index : 72;
  const targetY = 12 + (index % 2) * 13;
  return `M${Math.min(96, Math.max(4, localX))} ${baselineY + bend} C ${targetX - 16} ${
    baselineY + bend
  }, ${targetX - 10} ${targetY}, ${targetX} ${targetY}`;
}

export default function SkillSignalRow({
  skill,
  category,
  active,
  locked,
  mode,
  projectCodes,
  onEngage,
  onSelect,
}: SkillSignalRowProps) {
  const rowRef = useRef<HTMLButtonElement | null>(null);
  const baselineRef = useRef<SVGPathElement | null>(null);
  const connectionRefs = useRef<Array<SVGPathElement | null>>([]);
  const lastPathRef = useRef({ localX: 50, bend: 0 });
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const wasLockedRef = useRef(false);
  const [engaged, setEngaged] = useState(false);
  const fullMotion = mode === 'full';

  const writePaths = useCallback(
    (localX: number, bend: number) => {
      lastPathRef.current = { localX, bend };
      baselineRef.current?.setAttribute('d', getBaselinePath(localX, bend));
      connectionRefs.current.forEach((path, index) => {
        path?.setAttribute('d', getConnectionPath(index, projectCodes.length, localX, bend));
      });
    },
    [projectCodes.length]
  );

  const updateFromPointer = useCallback(
    (point: PointerPoint) => {
      if (!fullMotion || locked) return;
      const row = rowRef.current;
      if (!row) return;
      const rect = row.getBoundingClientRect();
      const localX = Math.max(0, Math.min(100, ((point.x - rect.left) / rect.width) * 100));
      const localY = point.y - rect.top;
      const bend = getFieldBend({
        point: localY,
        origin: baselineY,
        radius: fieldRadius,
        maxShift,
      });

      writePaths(localX, bend);
    },
    [fullMotion, locked, writePaths]
  );

  usePointerPosition(fullMotion && engaged && !locked ? updateFromPointer : null);

  useEffect(() => {
    if (locked) {
      setEngaged(true);
      wasLockedRef.current = true;
      return;
    }

    if (wasLockedRef.current) {
      wasLockedRef.current = false;
      hoverRef.current = false;
      focusRef.current = false;
      setEngaged(false);
      writePaths(lastPathRef.current.localX, 0);
      return;
    }

    if (!hoverRef.current && !focusRef.current) {
      setEngaged(false);
      writePaths(lastPathRef.current.localX, 0);
    }
  }, [locked, writePaths]);

  useEffect(() => {
    if (!fullMotion) {
      writePaths(50, 0);
    }
  }, [fullMotion, writePaths]);

  const engage = () => {
    hoverRef.current = true;
    setEngaged(true);
    onEngage(skill);
  };

  const releaseHover = () => {
    hoverRef.current = false;
    if (!locked && !focusRef.current) {
      setEngaged(false);
      writePaths(lastPathRef.current.localX, 0);
    }
  };

  const focus = () => {
    focusRef.current = true;
    setEngaged(true);
    onEngage(skill);
  };

  const blur = () => {
    focusRef.current = false;
    if (!locked && !hoverRef.current) {
      setEngaged(false);
      writePaths(lastPathRef.current.localX, 0);
    }
  };

  return (
    <button
      ref={rowRef}
      type="button"
      className={cn(
        'skills-archive__skill skill-signal-row',
        active && 'is-active',
        locked && 'is-locked',
        engaged && 'is-engaged'
      )}
      aria-pressed={locked}
      onMouseEnter={engage}
      onMouseLeave={releaseHover}
      onFocus={focus}
      onBlur={blur}
      onClick={() => onSelect(skill)}
    >
      <span className="skill-signal-row__category">{category}</span>
      <span className="skill-signal-row__label">{skill.name}</span>
      <em>{skill.summary}</em>
      <small>{skill.projectSlugs.length} systems</small>
      <span className="skill-signal-row__codes" aria-hidden={fullMotion ? 'true' : undefined}>
        {projectCodes.map((code) => (
          <span key={code}>{code}</span>
        ))}
      </span>
      <svg
        className="skill-signal-row__field"
        viewBox="0 0 100 44"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={baselineRef} className="skill-signal-row__baseline" d={getBaselinePath()} />
        {projectCodes.map((code, index) => {
          const total = projectCodes.length;
          const spacing = total > 1 ? 52 / (total - 1) : 0;
          const cx = total > 1 ? 56 + spacing * index : 72;
          const cy = 12 + (index % 2) * 13;

          return (
            <g key={code}>
              <path
                ref={(node) => {
                  connectionRefs.current[index] = node;
                }}
                className="skill-signal-row__connection"
                d={getConnectionPath(index, projectCodes.length)}
                pathLength="1"
                style={{ transitionDelay: engaged || locked ? `${index * 40}ms` : '0ms' }}
              />
              <circle
                className="skill-signal-row__node"
                cx={cx}
                cy={cy}
                r="1.35"
                style={{ transitionDelay: engaged || locked ? `${index * 40 + 80}ms` : '0ms' }}
              />
            </g>
          );
        })}
      </svg>
    </button>
  );
}
