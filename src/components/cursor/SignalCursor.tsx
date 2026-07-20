'use client';

import CoordinateCursor from '@/components/experience/CoordinateCursor';
import type { MotionMode } from '@/lib/gridAnomaly';

export default function SignalCursor({ mode }: { mode: MotionMode }) {
  return <CoordinateCursor mode={mode} />;
}
