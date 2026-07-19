import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectWorkflowProps = {
  project: Project;
};

export default function ProjectWorkflow({ project }: ProjectWorkflowProps) {
  if (!project.workflow?.length) return null;

  return (
    <GridShell id="workflow" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="06">Workflow</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section">How data moves.</h2>
        <ol className="mt-8 border-t border-line">
          {project.workflow.map((step, index) => (
            <li
              key={step.label}
              className="grid gap-5 border-b border-line py-5 md:grid-cols-[5rem_1fr_2fr]"
            >
              <span className="numeric-index">0{index + 1}</span>
              <h3 className="heading-card uppercase">{step.label}</h3>
              <p className="body text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </GridShell>
  );
}
