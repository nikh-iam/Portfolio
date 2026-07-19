import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectOverviewProps = {
  project: Project;
};

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const items = [
    ['Role', project.role],
    ['Domain', project.category],
    ['Period', project.period],
    ['Platform', project.platform],
    ['Responsibility', project.responsibilities[0]],
    ['Status', project.status],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  if (!items.length) return null;

  return (
    <GridShell id="overview" className="py-16" gridClassName="gap-y-6">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="01">Overview</SectionLabel>
      </div>
      <dl className="col-span-4 grid border-t border-line md:col-span-8 md:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
        {items.map(([label, value]) => (
          <div key={label} className="border-b border-line py-5 md:pr-6">
            <dt className="metadata text-muted">{label}</dt>
            <dd className="body mt-3 text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </GridShell>
  );
}
