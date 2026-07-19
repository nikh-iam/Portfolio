import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectTechnologyIndexProps = {
  project: Project;
};

export default function ProjectTechnologyIndex({ project }: ProjectTechnologyIndexProps) {
  const groups = project.technologyGroups?.length
    ? project.technologyGroups
    : [{ title: 'Stack', items: project.technologies }];

  if (!groups.length) return null;

  return (
    <GridShell id="technology" className="py-16" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="11">Technology</SectionLabel>
      </div>
      <div className="col-span-4 grid gap-6 md:col-span-8 md:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="border-t border-line pt-5">
            <p className="metadata text-muted">{group.title}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="metadata border border-line px-2 py-1 text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GridShell>
  );
}
