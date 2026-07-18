'use client';

import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';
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

const keyboardTraceX = 62;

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
  const traceXRef = useRef(50);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const wasLockedRef = useRef(false);
  const [engaged, setEngaged] = useState(false);
  const fullMotion = mode === 'full';

  const writeTrace = useCallback((localX: number) => {
    const nextX = Math.max(8, Math.min(92, localX));
    traceXRef.current = nextX;
    rowRef.current?.style.setProperty('--skill-trace-x', `${nextX}%`);
  }, []);

  const writeTraceFromClientX = useCallback(
    (clientX: number) => {
      if (!fullMotion || locked) return;
      const row = rowRef.current;
      if (!row) return;
      const rect = row.getBoundingClientRect();
      const localX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));

      writeTrace(localX);
    },
    [fullMotion, locked, writeTrace]
  );

  const writeTraceFromPoint = useCallback(
    (point: PointerPoint) => {
      writeTraceFromClientX(point.x);
    },
    [writeTraceFromClientX]
  );

  usePointerPosition(fullMotion && engaged && !locked ? writeTraceFromPoint : null);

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
      return;
    }

    if (!hoverRef.current && !focusRef.current) {
      setEngaged(false);
    }
  }, [locked]);

  useEffect(() => {
    if (!fullMotion) {
      writeTrace(50);
    }
  }, [fullMotion, writeTrace]);

  const engage = (event: MouseEvent<HTMLButtonElement>) => {
    hoverRef.current = true;
    setEngaged(true);
    writeTraceFromClientX(event.clientX);
    onEngage(skill);
  };

  const releaseHover = () => {
    hoverRef.current = false;
    if (!locked && !focusRef.current) {
      setEngaged(false);
    }
  };

  const focus = () => {
    focusRef.current = true;
    setEngaged(true);
    if (!hoverRef.current) {
      writeTrace(keyboardTraceX);
    }
    onEngage(skill);
  };

  const blur = () => {
    focusRef.current = false;
    if (!locked && !hoverRef.current) {
      setEngaged(false);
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
      <span className="skill-signal-row__trace" aria-hidden="true">
        <span className="skill-signal-row__node" />
      </span>
    </button>
  );
}
