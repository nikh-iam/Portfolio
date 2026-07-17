import GridShell from '@/components/layout/GridShell';
import type { Project } from '@/data/types';

type ProjectNarrativeProps = {
  project: Project;
};

export default function ProjectNarrative({ project }: ProjectNarrativeProps) {
  return (
    <GridShell id="narrative" className="py-16" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <p className="metadata text-muted">Narrative</p>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <p className="body-large text-muted">{project.introduction}</p>
      </div>
    </GridShell>
  );
}
