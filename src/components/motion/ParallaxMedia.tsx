'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';

type ParallaxMediaProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
};

export default function ParallaxMedia({ children, className, distance = 28 }: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div ref={ref} className={cn(className)} style={reducedMotion ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
