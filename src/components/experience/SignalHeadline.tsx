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
  mobileAlternate?: string;
  radius?: number;
  alternateScale?: number;
};

function renderLines(lines: string[], lineClassName?: string, interactive = false) {
  return lines.map((line, index) => (
    <span
      key={`${line}-${index}`}
      className={cn('signal-headline__line', lineClassName)}
      data-mask-line={interactive ? 'true' : undefined}
    >
      {line}
    </span>
  ));
}

export default function SignalHeadline({
  id,
  visibleLines,
  alternateLines,
  as: Component = 'h2',
  className,
  lineClassName,
  alternateClassName,
  mobileAlternate,
  radius = 220,
  alternateScale = 1,
}: SignalHeadlineProps) {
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
          '--mask-target-radius': `${radius}px`,
          '--mask-overscan': '260px',
          '--alternate-scale': alternateScale,
        } as CSSProperties
      }
    >
      <Component className={cn('signal-headline__text', className)}>
        {renderLines(visibleLines, lineClassName, true)}
      </Component>
      <div className="signal-headline__alternate" aria-hidden="true">
        <div
          className={cn(
            'signal-headline__text signal-headline__alternate-text',
            className,
            alternateClassName
          )}
        >
          {renderLines(alternateLines, lineClassName)}
        </div>
      </div>
      <p className="signal-headline__mobile" aria-hidden="true">
        {renderLines(mobileAlternate ? mobileAlternate.split('\n') : alternateLines)}
      </p>
    </div>
  );
}
