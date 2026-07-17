'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { motionEase } from '@/lib/motion';

const nodes = [
  { id: '01', label: 'Client', x: 12, y: 16 },
  { id: '02', label: 'Secure ingestion', x: 34, y: 32 },
  { id: '03', label: 'Validation', x: 22, y: 50 },
  { id: '04', label: 'Processing', x: 52, y: 62 },
  { id: '05', label: 'Storage', x: 74, y: 46 },
  { id: '06', label: 'API / PACS / Viewer', x: 86, y: 76 },
];

const path =
  'M12 16 C22 16 28 28 34 32 C28 38 24 44 22 50 C32 56 42 60 52 62 C60 56 66 50 74 46 C80 54 84 64 86 76';

export default function SystemMapDiagram() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.42 });
  const reducedMotion = useReducedMotion();
  const active = reducedMotion || inView;

  return (
    <div ref={ref} className="relative border border-line bg-background p-4 md:p-6">
      <div className="grid grid-cols-3 gap-px border border-line bg-line">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="aspect-[4/2.7] bg-background" />
        ))}
      </div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        role="img"
        aria-label="Generalized architecture flow from client to secure ingestion, validation, processing, storage, and API, PACS, or viewer output."
      >
        <motion.path
          d={path}
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="0.55"
          vectorEffect="non-scaling-stroke"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0.35 }}
          animate={active ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.6, ease: motionEase }}
        />
        <motion.circle
          r="1.6"
          fill="var(--signal)"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={
            active
              ? {
                  opacity: [0, 1, 1, 0],
                  cx: nodes.map((node) => node.x),
                  cy: nodes.map((node) => node.y),
                }
              : undefined
          }
          transition={{ duration: 1.8, delay: 0.6, ease: motionEase }}
        />
        {nodes.map((node, index) => (
          <motion.g
            key={node.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={active ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.35, delay: 0.18 + index * 0.14, ease: motionEase }}
          >
            <line
              x1={node.x}
              y1={node.y - 5}
              x2={node.x}
              y2={node.y + 5}
              stroke={index === nodes.length - 1 ? 'var(--signal)' : 'var(--line-strong)'}
              strokeWidth="0.35"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={node.x - 5}
              y1={node.y}
              x2={node.x + 5}
              y2={node.y}
              stroke={index === nodes.length - 1 ? 'var(--signal)' : 'var(--line-strong)'}
              strokeWidth="0.35"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={index === nodes.length - 1 ? 2.8 : 2.2}
              fill="var(--background)"
              stroke={index === nodes.length - 1 ? 'var(--signal)' : 'var(--foreground)'}
              strokeWidth="0.45"
              vectorEffect="non-scaling-stroke"
            />
          </motion.g>
        ))}
      </svg>

      <ol className="relative mt-6 grid gap-3 md:grid-cols-2">
        {nodes.map((node, index) => (
          <motion.li
            key={node.id}
            className="grid grid-cols-[2.5rem_1fr] border-t border-line pt-3"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.35, delay: 0.38 + index * 0.12, ease: motionEase }}
          >
            <span className="numeric-index">{node.id}</span>
            <span className="metadata text-foreground">{node.label}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
