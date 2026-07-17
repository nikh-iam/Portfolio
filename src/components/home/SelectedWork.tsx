import Link from 'next/link';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionLabel from '@/components/ui/SectionLabel';
import { featuredProjects } from '@/data/projects';
import ProjectSystemCover from './ProjectSystemCover';

export default function SelectedWork() {
  return (
    <GridShell id="work" gridClassName="gap-y-12">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="02">Work</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-7">
        <h2 className="heading-section">
          Selected
          <br />
          systems
        </h2>
        <ArrowLink href="/archive" className="mt-8">
          View full archive
        </ArrowLink>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-12">
        <div className="space-y-20 md:space-y-28">
          {featuredProjects.map((project, index) => {
            const flipped = index % 2 === 1;

            return (
              <Reveal
                as="article"
                key={project.slug}
                delay={index * 0.08}
                className="group border-t border-line-strong pt-5"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="grid gap-5 text-foreground no-underline md:grid-cols-8 lg:grid-cols-12"
                  aria-label={`View system: ${project.title}`}
                  data-cursor="project"
                >
                  <div
                    className={[
                      'col-span-4 md:col-span-4 lg:col-span-5',
                      flipped ? 'md:order-2 lg:col-start-8' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className="relative overflow-hidden bg-surface transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.025]">
                      <ProjectSystemCover project={project} />
                    </div>
                  </div>

                  <div
                    className={[
                      'col-span-4 flex flex-col justify-between md:col-span-4 lg:col-span-6',
                      flipped ? 'md:order-1 lg:col-start-1' : 'lg:col-start-7',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
                        <p className="numeric-index">{project.index}</p>
                        <p className="metadata text-muted">
                          {project.period} / {project.category}
                        </p>
                      </div>
                      <h3 className="heading-section mt-6 transition-colors duration-300 group-hover:text-signal">
                        {project.title}
                      </h3>
                      <p className="body-large mt-6 text-muted">{project.summary}</p>
                    </div>

                    <div className="mt-8">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 5).map((technology) => (
                          <span
                            key={technology}
                            className="metadata border border-line px-2 py-1 text-muted transition-colors group-hover:border-line-strong group-hover:text-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                      <p className="metadata mt-6 inline-flex items-center gap-2 text-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-signal">
                        View system -&gt;
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </GridShell>
  );
}
