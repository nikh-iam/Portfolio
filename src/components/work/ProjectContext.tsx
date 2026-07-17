import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectContextProps = {
  project: Project;
};

export default function ProjectContext({ project }: ProjectContextProps) {
  if (!project.context?.length) return null;

  return (
    <GridShell id="context" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="02">Context</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
        <Reveal>
          <h2 className="heading-section">Where the system operates.</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 border-t border-line">
          {project.context.map((item) => (
            <p key={item} className="body-large border-b border-line py-5 text-muted">
              {item}
            </p>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
