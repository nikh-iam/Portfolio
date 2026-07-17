import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectDecisionsProps = {
  project: Project;
};

export default function ProjectDecisions({ project }: ProjectDecisionsProps) {
  if (!project.decisions?.length) return null;

  return (
    <GridShell id="decisions" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="07">Decisions</SectionLabel>
        <h2 className="heading-section mt-6">Reasoning over decoration.</h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <div className="border-t border-line">
          {project.decisions.map((decision, index) => (
            <article
              key={decision.decision}
              className="grid gap-5 border-b border-line py-6 md:grid-cols-8"
            >
              <p className="numeric-index md:col-span-1">0{index + 1}</p>
              <div className="md:col-span-3">
                <p className="metadata text-muted">Decision</p>
                <h3 className="heading-card mt-3">{decision.decision}</h3>
              </div>
              <div className="space-y-5 md:col-span-4">
                <div>
                  <p className="metadata text-muted">Why</p>
                  <p className="body mt-2 text-muted">{decision.reason}</p>
                </div>
                {decision.alternative ? (
                  <div>
                    <p className="metadata text-muted">Alternative</p>
                    <p className="body mt-2 text-muted">{decision.alternative}</p>
                  </div>
                ) : null}
                {decision.tradeoff ? (
                  <div>
                    <p className="metadata text-muted">Tradeoff</p>
                    <p className="body mt-2 text-muted">{decision.tradeoff}</p>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
