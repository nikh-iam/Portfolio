'use client';

import type { CSSProperties } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMotionMode } from '@/hooks/useMotionMode';

function pad(value: number) {
  return value.toString().padStart(2, '0');
}

export default function SectionProgress() {
  const { mode } = useMotionMode();
  const { activeIndex, sectionCount } = useActiveSection();

  if (mode !== 'full') return null;

  return (
    <div
      className="section-progress"
      style={
        {
          '--section-progress-index': activeIndex,
          '--section-progress-count': sectionCount,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div className="section-progress__track">
        <span className="section-progress__signal" />
      </div>
      <div>
        <p className="metadata text-muted">Section</p>
        <p className="metadata mt-2 text-foreground">
          <span className="text-signal">{pad(activeIndex + 1)}</span> / {pad(sectionCount)}
        </p>
      </div>
    </div>
  );
}
