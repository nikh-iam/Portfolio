import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';
import ArchitectureDiagram from './ArchitectureDiagram';

type ProjectArchitectureProps = {
  project: Project;
};

export default function ProjectArchitecture({ project }: ProjectArchitectureProps) {
  if (!project.architecture.length) return null;

  return (
    <GridShell id="architecture" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="05">Architecture</SectionLabel>
        <h2 className="heading-section mt-6">Sanitized system model.</h2>
        <p className="body mt-6 text-muted">
          Generic labels are used for public clarity without exposing private identifiers,
          hostnames, credentials, or production resource names.
        </p>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <ArchitectureDiagram nodes={project.architecture} connections={project.connections} />
      </div>
    </GridShell>
  );
}
