import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectResponsibilitiesProps = {
  project: Project;
};

export default function ProjectResponsibilities({ project }: ProjectResponsibilitiesProps) {
  if (!project.responsibilities.length) return null;

  return (
    <GridShell id="responsibility" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="04">Responsibility</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section">What I worked on.</h2>
        <ol className="mt-8 border-t border-line">
          {project.responsibilities.map((item, index) => (
            <li key={item} className="grid gap-4 border-b border-line py-5 md:grid-cols-[6rem_1fr]">
              <span className="numeric-index">0{index + 1}</span>
              <span className="body-large text-muted">{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </GridShell>
  );
}
