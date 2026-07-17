'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ParallaxMediaProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
};

export default function ParallaxMedia({ children, className, distance = 28 }: ParallaxMediaProps) {
  return (
    <div className={cn('relative', className)} data-parallax-distance={distance}>
      {children}
    </div>
  );
}
