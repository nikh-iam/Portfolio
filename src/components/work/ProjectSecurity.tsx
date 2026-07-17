import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectSecurityProps = {
  project: Project;
};

export default function ProjectSecurity({ project }: ProjectSecurityProps) {
  const groups = project.securityGroups?.length
    ? project.securityGroups
    : project.security.length
      ? [{ title: 'Security', items: project.security }]
      : [];

  if (!groups.length) return null;

  return (
    <GridShell id="security" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="08">Security</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section">Concrete controls, not badges.</h2>
        <div className="mt-8 grid border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <article
              key={group.title}
              className="border-b border-line py-5 md:pr-6 lg:border-r lg:pl-5 lg:first:pl-0"
            >
              <h3 className="metadata text-signal">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="body text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
