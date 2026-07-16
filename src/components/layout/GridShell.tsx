import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type GridShellProps = {
  as?: ElementType;
  id?: string;
  children: ReactNode;
  className?: string;
  gridClassName?: string;
};

export default function GridShell({
  as: Component = 'section',
  id,
  children,
  className,
  gridClassName,
}: GridShellProps) {
  return (
    <Component id={id} className={cn('page-container section-boundary section-space', className)}>
      <div className={cn('grid-container', gridClassName)}>{children}</div>
    </Component>
  );
}
