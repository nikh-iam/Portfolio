import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectReliabilityProps = {
  project: Project;
};

export default function ProjectReliability({ project }: ProjectReliabilityProps) {
  if (!project.reliability?.length && !project.observability?.length) return null;

  return (
    <GridShell id="reliability" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="09">Reliability</SectionLabel>
        <h2 className="heading-section mt-6">Failure paths made visible.</h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        {project.reliability?.length ? (
          <>
            <p className="metadata text-muted">Failure handling</p>
            <ul className="mt-4 border-t border-line">
              {project.reliability.map((item) => (
                <li key={item} className="body border-b border-line py-4 text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
        {project.observability?.length ? (
          <>
            <p className="metadata text-muted">Observability</p>
            <ul className="mt-4 border-t border-line">
              {project.observability.map((item) => (
                <li key={item} className="metadata border-b border-line py-4 text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </GridShell>
  );
}
