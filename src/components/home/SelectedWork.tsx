import GridShell from '@/components/layout/GridShell';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionLabel from '@/components/ui/SectionLabel';
import { featuredProjects } from '@/data/projects';

export default function SelectedWork() {
  return (
    <GridShell id="work">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="02">Selected work</SectionLabel>
        <h2 className="heading-section mt-6">Systems in motion.</h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <div className="space-y-10">
          {featuredProjects.map((project) => (
            <article key={project.slug} className="border-t border-line pt-5">
              <div className="grid gap-4 md:grid-cols-[8rem_1fr_auto]">
                <p className="numeric-index">{project.index}</p>
                <div>
                  <h3 className="heading-card">{project.title}</h3>
                  <p className="metadata mt-2 text-muted">
                    {project.period} / {project.category}
                  </p>
                  <p className="body mt-4 text-muted">{project.summary}</p>
                </div>
                <ArrowLink href={`/work/${project.slug}`}>Open</ArrowLink>
              </div>
            </article>
          ))}
        </div>
        <ArrowLink href="/archive" className="mt-10">
          View archive
        </ArrowLink>
      </div>
    </GridShell>
  );
}
