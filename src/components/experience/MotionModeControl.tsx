'use client';

import { useMotionMode } from '@/hooks/useMotionMode';
import type { MotionMode } from '@/lib/gridAnomaly';
import { cn } from '@/lib/utils';

const modes: MotionMode[] = ['full', 'reduced', 'static'];

export default function MotionModeControl() {
  const { mode, preference, setPreference } = useMotionMode();

  return (
    <div className="motion-control" aria-label="Motion mode control">
      <p className="metadata text-muted">Motion</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {modes.map((item) => {
          const active = (preference ?? mode) === item;
          return (
            <button
              key={item}
              type="button"
              className={cn(
                'metadata border px-2 py-1 transition-colors',
                active
                  ? 'border-signal bg-signal text-background'
                  : 'border-line text-foreground hover:border-signal'
              )}
              aria-pressed={active}
              onClick={() => setPreference(item)}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
