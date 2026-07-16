import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GridShell from '@/components/layout/GridShell';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionLabel from '@/components/ui/SectionLabel';
import { getProjectBySlug, projects } from '@/data/projects';

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project not found - Nikhil A Mathew',
    };
  }

  return {
    title: `${project.title} - Nikhil A Mathew`,
    description: project.summary,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main>
      <GridShell id="project" className="min-h-[70vh] border-t-0">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel index={project.index}>Case study</SectionLabel>
          <h1 className="heading-section mt-6">{project.title}</h1>
          <p className="metadata mt-6 text-muted">
            {project.period} / {project.category}
          </p>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <p className="body-large">{project.introduction}</p>
          <section className="mt-12 border-t border-line pt-6">
            <h2 className="heading-card">Problem</h2>
            <p className="body mt-4 text-muted">{project.problem}</p>
          </section>
          <section className="mt-10 border-t border-line pt-6">
            <h2 className="heading-card">Architecture</h2>
            <ul className="body mt-4 list-inside list-disc text-muted">
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="mt-10 border-t border-line pt-6">
            <h2 className="heading-card">Security</h2>
            <ul className="body mt-4 list-inside list-disc text-muted">
              {project.security.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="mt-10 border-t border-line pt-6">
            <h2 className="heading-card">Technologies</h2>
            <p className="body mt-4 text-muted">{project.technologies.join(' / ')}</p>
          </section>
          <ArrowLink href="/archive" className="mt-12">
            Back to archive
          </ArrowLink>
        </div>
      </GridShell>
    </main>
  );
}
