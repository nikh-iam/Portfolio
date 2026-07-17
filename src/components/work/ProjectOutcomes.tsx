import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectOutcomesProps = {
  project: Project;
};

export default function ProjectOutcomes({ project }: ProjectOutcomesProps) {
  if (!project.outcomes.length && !project.lessons?.length && !project.nextSteps?.length)
    return null;

  return (
    <GridShell id="outcomes" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="10">Outcomes</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section">Operational value without inflated metrics.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {project.outcomes.length ? (
            <div>
              <p className="metadata text-muted">Outcome</p>
              <ul className="mt-4 border-t border-line">
                {project.outcomes.map((item) => (
                  <li key={item} className="body border-b border-line py-4 text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {project.lessons?.length ? (
            <div>
              <p className="metadata text-muted">Lessons</p>
              <ul className="mt-4 border-t border-line">
                {project.lessons.map((item) => (
                  <li key={item} className="body border-b border-line py-4 text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {project.nextSteps?.length ? (
            <div>
              <p className="metadata text-muted">Next improvements</p>
              <ul className="mt-4 border-t border-line">
                {project.nextSteps.map((item) => (
                  <li key={item} className="body border-b border-line py-4 text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </GridShell>
  );
}
