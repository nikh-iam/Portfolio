import type { CSSProperties, ElementType } from 'react';
import { cn } from '@/lib/utils';

type SignalHeadlineProps = {
  id: string;
  visibleLines: string[];
  alternateLines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  alternateClassName?: string;
  radius?: number;
};

export default function SignalHeadline({
  id,
  visibleLines,
  alternateLines,
  as: Component = 'h2',
  className,
  lineClassName,
  alternateClassName,
  radius = 220,
}: SignalHeadlineProps) {
  const lineCount = Math.max(visibleLines.length, alternateLines.length);

  return (
    <div
      className="signal-headline"
      data-signal-headline={id}
      data-mask-radius={radius}
      data-mask-state="inactive"
      style={
        {
          '--mask-x': '-1000px',
          '--mask-y': '-1000px',
          '--mask-radius': '0px',
          '--lens-width': '11px',
          '--lens-height': '11px',
          '--lens-half-width': '5.5px',
          '--lens-half-height': '5.5px',
          '--lens-radius': '28% 34% 30% 38% / 34% 28% 38% 30%',
          '--lens-rotation': '0deg',
          '--mask-target-radius': `${radius}px`,
          '--mask-overscan': '260px',
        } as CSSProperties
      }
    >
      <Component className={cn('signal-headline__text', className)}>
        {Array.from({ length: lineCount }).map((_, index) => (
          <span
            key={`${visibleLines[index] ?? ''}-${index}`}
            className={cn('signal-headline__line', lineClassName)}
            data-mask-line="true"
          >
            <span className="signal-headline__visible-line">{visibleLines[index] ?? ''}</span>
            <span className="signal-headline__alternate-line" aria-hidden="true">
              {alternateLines[index] ?? ''}
            </span>
          </span>
        ))}
      </Component>
      <div className={cn('signal-headline__paint', alternateClassName)} aria-hidden="true">
        <div className={cn('signal-headline__text signal-headline__paint-content', className)}>
          {Array.from({ length: lineCount }).map((_, index) => (
            <span
              key={`${alternateLines[index] ?? ''}-${index}`}
              className={cn('signal-headline__line', lineClassName)}
            >
              <span className="signal-headline__paint-line">{alternateLines[index] ?? ''}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
