import type { Metadata } from 'next';
import GridShell from '@/components/layout/GridShell';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionLabel from '@/components/ui/SectionLabel';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Archive - Nikhil A Mathew',
  description: 'All projects and system studies from Nikhil A Mathew.',
  alternates: {
    canonical: '/archive',
  },
  openGraph: {
    title: 'Archive - Nikhil A Mathew',
    description: 'All projects and system studies from Nikhil A Mathew.',
  },
  twitter: {
    card: 'summary',
    title: 'Archive - Nikhil A Mathew',
    description: 'All projects and system studies from Nikhil A Mathew.',
  },
};

export default function ArchivePage() {
  return (
    <main id="main-content" data-motion-theme="archive">
      <GridShell id="archive" className="min-h-[70vh] border-t-0">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel index="A">Archive</SectionLabel>
          <h1 className="heading-section mt-6">All systems and experiments.</h1>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-8">
          <div className="space-y-8">
            {projects.map((project) => (
              <article key={project.slug} className="border-t border-line pt-5">
                <p className="numeric-index">{project.index}</p>
                <h2 className="heading-card mt-4">{project.title}</h2>
                <p className="metadata mt-2 text-muted">
                  {project.period} / {project.category}
                </p>
                <p className="body mt-4 text-muted">{project.summary}</p>
                <ArrowLink href={`/work/${project.slug}`} className="mt-5">
                  Open case study
                </ArrowLink>
              </article>
            ))}
          </div>
        </div>
      </GridShell>
    </main>
  );
}
