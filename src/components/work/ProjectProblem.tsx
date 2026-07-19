import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectProblemProps = {
  project: Project;
};

export default function ProjectProblem({ project }: ProjectProblemProps) {
  const problems = project.problems?.length ? project.problems : [project.problem];
  const constraints = project.constraints ?? [];

  return (
    <GridShell id="problem" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="03">Problem</SectionLabel>
        <h2 className="heading-section mt-6">The engineering pressure.</h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <div className="border-t border-line">
          {problems.map((item, index) => (
            <p key={item} className="body-large border-b border-line py-5 text-muted">
              <span className="numeric-index mr-4">0{index + 1}</span>
              {item}
            </p>
          ))}
        </div>
      </div>
      {constraints.length ? (
        <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
          <p className="metadata text-muted">Constraints</p>
          <ul className="mt-4 border-t border-line">
            {constraints.map((item) => (
              <li key={item} className="metadata border-b border-line py-4 text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </GridShell>
  );
}
