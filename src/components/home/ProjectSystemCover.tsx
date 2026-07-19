'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import DecryptText from '@/components/motion/DecryptText';
import type { Project } from '@/data/types';
import { cn } from '@/lib/utils';

type ProjectSystemCoverProps = {
  project: Project;
};

const variantMap = {
  infrastructure: {
    labels: ['INGEST', 'VALIDATE', 'ARCHIVE'],
    nodes: [
      [18, 28],
      [48, 54],
      [82, 34],
    ],
    path: 'M18 28 L48 54 L82 34',
  },
  workflow: {
    labels: ['QUEUE', 'CHECK', 'STATUS'],
    nodes: [
      [15, 70],
      [42, 32],
      [76, 58],
    ],
    path: 'M15 70 C26 42 34 34 42 32 S64 48 76 58',
  },
  intelligence: {
    labels: ['SIGNAL', 'MODEL', 'REVIEW'],
    nodes: [
      [20, 36],
      [50, 28],
      [78, 66],
    ],
    path: 'M20 36 L50 28 L78 66',
  },
  distributed: {
    labels: ['RESOURCE', 'SYNC', 'REPORT'],
    nodes: [
      [16, 24],
      [34, 72],
      [66, 42],
      [86, 70],
    ],
    path: 'M16 24 L34 72 L66 42 L86 70',
  },
};

function getVariant(project: Project): keyof typeof variantMap {
  const text =
    `${project.title} ${project.category} ${project.technologies.join(' ')}`.toLowerCase();

  if (text.includes('dicom') || text.includes('imaging') || text.includes('infrastructure')) {
    return 'infrastructure';
  }

  if (text.includes('automation') || text.includes('workflow') || text.includes('dashboard')) {
    return 'workflow';
  }

  if (
    text.includes('threat') ||
    text.includes('machine') ||
    text.includes('vision') ||
    text.includes('ai')
  ) {
    return 'intelligence';
  }

  return 'distributed';
}

export default function ProjectSystemCover({ project }: ProjectSystemCoverProps) {
  const coverRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const reducedMotion = useReducedMotion();
  const acronym = project.shortTitle
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
  const variant = getVariant(project);
  const config = variantMap[variant];

  useEffect(() => {
    const node = coverRef.current;
    if (!node || reducedMotion) {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.46, rootMargin: '0px 0px -12% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={coverRef}
      className={cn(
        'project-system-cover relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-surface p-5',
        active && 'is-active',
        variant === 'workflow' && 'items-end text-right',
        variant === 'intelligence' && 'justify-end',
        variant === 'distributed' && 'justify-between'
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:12.5%_20%] opacity-50" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          className="project-system-cover__path"
          d={config.path}
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="0.35"
          pathLength="1"
        />
        {config.nodes.map(([cx, cy], index) => (
          <g
            key={`${cx}-${cy}`}
            className="project-system-cover__node"
            style={{ transitionDelay: `${260 + index * 110}ms` }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={index === config.nodes.length - 1 ? 2.4 : 1.6}
              fill={index === 0 ? 'var(--signal)' : 'var(--foreground)'}
              opacity={index === 0 ? 1 : 0.55}
            />
          </g>
        ))}
      </svg>
      <div className="relative flex items-start justify-between gap-4">
        <p className="numeric-index">{project.index}</p>
        <p className="metadata max-w-44 text-right text-muted">
          {project.category}
          <br />
          {variant}
        </p>
      </div>
      <div className="relative">
        <p
          className={cn(
            'text-[clamp(4rem,10vw,9rem)] font-bold leading-none tracking-[-0.08em] text-foreground/90',
            variant === 'intelligence' && 'lg:translate-x-8',
            variant === 'distributed' && 'lg:-translate-y-4'
          )}
        >
          {active && !reducedMotion ? (
            <DecryptText text={acronym} delay={620} duration={420} />
          ) : (
            acronym
          )}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {config.labels.map((label) => (
            <span key={label} className="metadata border border-line px-2 py-1 text-muted">
              {label}
            </span>
          ))}
        </div>
      </div>
      <span
        className={cn(
          'absolute h-1 w-24 bg-signal',
          variant === 'workflow' ? 'right-0 top-0' : 'bottom-0 left-0'
        )}
      />
    </div>
  );
}
