'use client';

import { type ElementType, type ReactNode, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  once?: boolean;
};

export default function Reveal({
  as: Component = 'div',
  children,
  className,
  delay = 0,
  distance = 18,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);

    const node = ref.current;
    if (!node || reducedMotion) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.24, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [once, reducedMotion]);

  const enhanced = mounted && !reducedMotion;

  return (
    <Component
      ref={ref}
      className={cn('motion-safe-transform', className)}
      style={
        enhanced
          ? {
              opacity: 1,
              transform: visible ? 'translateY(0)' : `translateY(${distance}px)`,
              transitionDelay: `${delay}s`,
            }
          : undefined
      }
    >
      {children}
    </Component>
  );
}
