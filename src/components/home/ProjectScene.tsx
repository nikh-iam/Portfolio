import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project } from '@/data/types';
import { cn } from '@/lib/utils';
import ProjectSceneMotion from './project-scenes/ProjectSceneMotion';

type ProjectSceneProps = {
  project: Project;
  sceneIndex: string;
  eyebrow: string;
  thesis: string;
  role: string;
  technologies: string[];
  tone: 'light' | 'dark';
  layout: 'medical' | 'workflow' | 'threat';
  pinVisual?: boolean;
  children: ReactNode;
};

export default function ProjectScene({
  project,
  sceneIndex,
  eyebrow,
  thesis,
  role,
  technologies,
  tone,
  layout,
  pinVisual = false,
  children,
}: ProjectSceneProps) {
  const titleId = `project-scene-${project.slug}`;

  return (
    <section
      className={cn('project-scene', `project-scene--${tone}`, `project-scene--${layout}`)}
      data-project-scene={project.slug}
      data-project-tone={tone}
      data-pin-visual={pinVisual ? 'true' : 'false'}
      aria-labelledby={titleId}
    >
      <ProjectSceneMotion sceneId={project.slug} pinVisual={pinVisual} />
      <div className="project-scene__inner">
        <div className="project-scene__copy">
          <div className="project-scene__meta-row">
            <p className="numeric-index">{sceneIndex}</p>
            <p className="metadata">{eyebrow}</p>
          </div>
          <Link
            href={`/work/${project.slug}`}
            className="project-scene__title-link"
            data-cursor="open"
            aria-label={`Open case study: ${project.title}`}
          >
            <h3 id={titleId} className="project-scene__title">
              {project.title}
            </h3>
          </Link>
          <p className="project-scene__thesis">{thesis}</p>
          <dl className="project-scene__details">
            <div>
              <dt>ROLE</dt>
              <dd>{role}</dd>
            </div>
            <div>
              <dt>PERIOD</dt>
              <dd>{project.period}</dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>
          <ul className="project-scene__tech" aria-label={`${project.title} technologies`}>
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <Link
            href={`/work/${project.slug}`}
            className="project-scene__cta"
            data-cursor="project"
            aria-label={`View case study for ${project.title}`}
          >
            VIEW CASE
          </Link>
        </div>

        <Link
          href={`/work/${project.slug}`}
          className="project-scene__visual-link"
          data-cursor="project"
          aria-label={`View case study visual for ${project.title}`}
        >
          <div className="project-scene__visual" aria-hidden="true">
            {children}
          </div>
        </Link>
      </div>
    </section>
  );
}
