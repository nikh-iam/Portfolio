'use client';

import { useEffect, type ReactNode } from 'react';
import { getGsap } from '@/lib/gsap';

export default function GsapProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <>{children}</>;
}
