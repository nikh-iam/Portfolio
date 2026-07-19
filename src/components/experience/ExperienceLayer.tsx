'use client';

import { useMotionMode } from '@/hooks/useMotionMode';
import CoordinateCursor from './CoordinateCursor';
import FluidGrid from './FluidGrid';
import RouteTransitionLayer from './RouteTransitionLayer';

export default function ExperienceLayer() {
  const { mode } = useMotionMode();

  return (
    <>
      <FluidGrid mode={mode} />
      <CoordinateCursor mode={mode} />
      <RouteTransitionLayer mode={mode} />
    </>
  );
}
