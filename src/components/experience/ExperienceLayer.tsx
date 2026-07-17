'use client';

import { useMotionMode } from '@/hooks/useMotionMode';
import CoordinateCursor from './CoordinateCursor';
import FluidGrid from './FluidGrid';
import GridPreloader from './GridPreloader';
import MaskCoordinator from './MaskCoordinator';
import RouteTransitionLayer from './RouteTransitionLayer';

export default function ExperienceLayer() {
  const { mode } = useMotionMode();

  return (
    <>
      <GridPreloader mode={mode} />
      <MaskCoordinator mode={mode} />
      <FluidGrid mode={mode} />
      <CoordinateCursor mode={mode} />
      <RouteTransitionLayer mode={mode} />
    </>
  );
}
