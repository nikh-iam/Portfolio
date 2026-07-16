import type { Project } from '@/data/types';

type ProjectSystemCoverProps = {
  project: Project;
};

export default function ProjectSystemCover({ project }: ProjectSystemCoverProps) {
  const acronym = project.shortTitle
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <div
      className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-surface p-5"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:12.5%_20%] opacity-50" />
      <div className="relative flex items-start justify-between gap-4">
        <p className="numeric-index">{project.index}</p>
        <p className="metadata max-w-44 text-right text-muted">{project.category}</p>
      </div>
      <div className="relative">
        <p className="text-[clamp(4rem,10vw,9rem)] font-bold leading-none tracking-[-0.08em] text-foreground/90">
          {acronym}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology} className="metadata border border-line px-2 py-1 text-muted">
              {technology}
            </span>
          ))}
        </div>
      </div>
      <span className="absolute bottom-0 left-0 h-1 w-24 bg-signal" />
    </div>
  );
}
