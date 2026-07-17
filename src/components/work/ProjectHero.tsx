import Link from 'next/link';
import GridShell from '@/components/layout/GridShell';
import ProjectSystemCover from '@/components/home/ProjectSystemCover';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectHeroProps = {
  project: Project;
};

export default function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <GridShell
      id="project-hero"
      className="min-h-[calc(100svh-3.5rem)] border-t-0 pb-16 pt-10 md:pt-14"
      gridClassName="items-end gap-y-10"
    >
      <div className="col-span-4 md:col-span-8 lg:col-span-12">
        <Link href="/#work" className="metadata text-muted hover:text-signal" data-cursor="project">
          Back to selected work
        </Link>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <Reveal>
          <SectionLabel index={project.index}>System</SectionLabel>
          <p className="metadata mt-8 text-signal">{project.title}</p>
          <h1 className="display-lg mt-5 max-w-[11ch]">
            {(project.editorialTitle ?? project.title).split(' ').map((word, index) => (
              <span key={`${word}-${index}`}>
                {word}
                {index < (project.editorialTitle ?? project.title).split(' ').length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
        </Reveal>
      </div>

      <div className="col-span-4 md:col-span-4 lg:col-span-3 lg:col-start-10">
        <div className="border-t border-line pt-4">
          <p className="metadata text-muted">Period / {project.period}</p>
          <p className="metadata mt-3 text-muted">Domain / {project.category}</p>
          {project.role ? <p className="metadata mt-3 text-muted">Role / {project.role}</p> : null}
          {project.status ? (
            <p className="metadata mt-3 text-signal">Status / {project.status}</p>
          ) : null}
        </div>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-5">
        <Reveal delay={0.08}>
          <p className="body-large text-muted">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((technology) => (
              <span key={technology} className="metadata border border-line px-2 py-1 text-muted">
                {technology}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
        <Reveal delay={0.12}>
          <ProjectSystemCover project={project} />
        </Reveal>
      </div>
    </GridShell>
  );
}
