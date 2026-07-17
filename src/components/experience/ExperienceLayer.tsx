'use client';

import { useMotionMode } from '@/hooks/useMotionMode';
import SectionProgress from '@/components/navigation/SectionProgress';
import CoordinateCursor from './CoordinateCursor';
import FluidGrid from './FluidGrid';
import GridPreloader from './GridPreloader';
import RouteTransitionLayer from './RouteTransitionLayer';

export default function ExperienceLayer() {
  const { mode } = useMotionMode();

  return (
    <>
      <GridPreloader mode={mode} />
      <FluidGrid mode={mode} />
      <CoordinateCursor mode={mode} />
      <RouteTransitionLayer mode={mode} />
      <SectionProgress />
    </>
  );
}
