'use client';

import type { ReactNode } from 'react';
import type { MotionMode } from '@/lib/gridAnomaly';

type CursorProviderProps = {
  children: ReactNode;
  mode: MotionMode;
};

export default function CursorProvider({ children, mode }: CursorProviderProps) {
  if (mode !== 'full') return null;
  return <>{children}</>;
}
