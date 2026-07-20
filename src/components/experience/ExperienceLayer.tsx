'use client';

import { useMotionMode } from '@/hooks/useMotionMode';
import CursorProvider from '@/components/cursor/CursorProvider';
import SignalCursor from '@/components/cursor/SignalCursor';
import SignalLens from '@/components/cursor/SignalLens';
import FluidGrid from './FluidGrid';
import RouteTransitionLayer from './RouteTransitionLayer';

export default function ExperienceLayer() {
  const { mode } = useMotionMode();

  return (
    <>
      <FluidGrid mode={mode} />
      <CursorProvider mode={mode}>
        <SignalLens />
        <SignalCursor mode={mode} />
      </CursorProvider>
      <RouteTransitionLayer mode={mode} />
    </>
  );
}
