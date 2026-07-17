import Link from 'next/link';
import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectNavigationProps = {
  previous?: Project;
  next?: Project;
};

export default function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <GridShell id="project-navigation" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="13">Next</SectionLabel>
      </div>
      <div className="col-span-4 grid gap-5 md:col-span-8 md:grid-cols-2 lg:col-span-9">
        {previous ? (
          <Link
            href={`/work/${previous.slug}`}
            className="group border-t border-line pt-5 no-underline"
            data-cursor="next"
          >
            <p className="metadata text-muted">Previous system</p>
            <h2 className="heading-card mt-8 group-hover:text-signal">{previous.title}</h2>
            <p className="metadata mt-5 text-muted">{previous.period}</p>
          </Link>
        ) : (
          <div className="border-t border-line pt-5">
            <p className="metadata text-muted">Previous system</p>
            <p className="body mt-8 text-muted">Beginning of the archive.</p>
          </div>
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group border-t border-line pt-5 no-underline"
            data-cursor="next"
          >
            <p className="metadata text-muted">Next system</p>
            <h2 className="heading-card mt-8 group-hover:text-signal">{next.title}</h2>
            <p className="metadata mt-5 text-muted">{next.period}</p>
          </Link>
        ) : (
          <div className="border-t border-line pt-5">
            <p className="metadata text-muted">Next system</p>
            <p className="body mt-8 text-muted">End of the archive.</p>
          </div>
        )}
        <Link
          href="/#work"
          className="metadata mt-8 text-foreground hover:text-signal md:col-span-2"
          data-cursor="project"
        >
          Back to selected work -&gt;
        </Link>
      </div>
    </GridShell>
  );
}
