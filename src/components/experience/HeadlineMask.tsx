'use client';

import type { CSSProperties, ElementType } from 'react';
import { cn } from '@/lib/utils';

type HeadlineMaskProps = {
  id: string;
  visible: string;
  alternate: string;
  as?: ElementType;
  className?: string;
  alternateClassName?: string;
  mobileAlternate?: string;
  cursorRadius?: number;
};

function renderLines(value: string) {
  return value.split('\n').map((line, index, lines) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

export default function HeadlineMask({
  id,
  visible,
  alternate,
  as: Component = 'h2',
  className,
  alternateClassName,
  mobileAlternate,
  cursorRadius = 220,
}: HeadlineMaskProps) {
  return (
    <div
      className="headline-mask"
      data-headline-mask={id}
      data-mask-radius={cursorRadius}
      style={{ '--mask-radius': `${cursorRadius}px` } as CSSProperties}
    >
      <Component className={cn('headline-mask__text', className)}>{renderLines(visible)}</Component>
      <div
        className={cn(
          'headline-mask__text headline-mask__alternate',
          className,
          alternateClassName
        )}
        aria-hidden="true"
      >
        {renderLines(alternate)}
      </div>
      <p className="headline-mask__mobile" aria-hidden="true">
        {renderLines(mobileAlternate ?? alternate)}
      </p>
    </div>
  );
}
