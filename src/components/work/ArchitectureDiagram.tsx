'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { motionEase } from '@/lib/motion';
import type { ArchitectureConnection, ArchitectureNode } from '@/data/types';

type ArchitectureDiagramProps = {
  nodes: ArchitectureNode[];
  connections?: ArchitectureConnection[];
};

export default function ArchitectureDiagram({ nodes, connections = [] }: ArchitectureDiagramProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const active = reducedMotion || inView;
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div ref={ref}>
      <div className="hidden border border-line bg-background p-5 md:block">
        <svg
          viewBox="0 0 100 72"
          className="aspect-[16/9] w-full"
          role="img"
          aria-label="Sanitized architecture diagram showing project components and directional data flow."
        >
          <defs>
            <pattern id="architecture-grid" width="10" height="9" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 9" fill="none" stroke="var(--line)" strokeWidth="0.25" />
            </pattern>
          </defs>
          <rect width="100" height="72" fill="url(#architecture-grid)" opacity="0.8" />

          {connections.map((connection, index) => {
            const from = nodeById.get(connection.from);
            const to = nodeById.get(connection.to);
            if (!from || !to) return null;

            const midX = (from.x + to.x) / 2;
            const path = `M${from.x} ${from.y} C${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;

            return (
              <motion.path
                key={`${connection.from}-${connection.to}`}
                d={path}
                fill="none"
                stroke={connection.critical ? 'var(--signal)' : 'var(--line-strong)'}
                strokeWidth={connection.critical ? '0.65' : '0.45'}
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: 1, opacity: active ? 1 : 0.82 }}
                transition={{ duration: 0.9, delay: index * 0.12, ease: motionEase }}
              />
            );
          })}

          {nodes.map((node, index) => (
            <motion.g
              key={node.id}
              initial={false}
              animate={{ opacity: active ? 1 : 0.88, y: active ? 0 : 2 }}
              transition={{ duration: 0.3, delay: 0.18 + index * 0.08, ease: motionEase }}
            >
              <line
                x1={node.x - 4}
                x2={node.x + 4}
                y1={node.y}
                y2={node.y}
                stroke="var(--line-strong)"
                strokeWidth="0.35"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={node.x}
                x2={node.x}
                y1={node.y - 4}
                y2={node.y + 4}
                stroke="var(--line-strong)"
                strokeWidth="0.35"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="2.4"
                fill="var(--background)"
                stroke={index === 0 ? 'var(--signal)' : 'var(--foreground)'}
                strokeWidth="0.45"
                vectorEffect="non-scaling-stroke"
              />
              <text
                x={node.x}
                y={node.y + 8}
                textAnchor="middle"
                fill="var(--foreground)"
                fontSize="2.4"
                fontFamily="var(--font-mono)"
                letterSpacing="0.08em"
              >
                {node.label.toUpperCase()}
              </text>
              {node.group ? (
                <text
                  x={node.x}
                  y={node.y + 12}
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontSize="1.8"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.08em"
                >
                  {node.group.toUpperCase()}
                </text>
              ) : null}
            </motion.g>
          ))}
        </svg>
      </div>

      <ol className="border-t border-line md:hidden">
        {nodes.map((node, index) => (
          <li key={node.id} className="grid grid-cols-[3rem_1fr] border-b border-line py-4">
            <span className="numeric-index">0{index + 1}</span>
            <span>
              <span className="metadata block text-foreground">{node.label}</span>
              {node.group ? (
                <span className="metadata mt-1 block text-muted">{node.group}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
