import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectArchitecture from '@/components/work/ProjectArchitecture';
import ProjectContext from '@/components/work/ProjectContext';
import ProjectDecisions from '@/components/work/ProjectDecisions';
import ProjectGallery from '@/components/work/ProjectGallery';
import ProjectHero from '@/components/work/ProjectHero';
import ProjectNavigation from '@/components/work/ProjectNavigation';
import ProjectNarrative from '@/components/work/ProjectNarrative';
import ProjectOutcomes from '@/components/work/ProjectOutcomes';
import ProjectOverview from '@/components/work/ProjectOverview';
import ProjectProblem from '@/components/work/ProjectProblem';
import ProjectReliability from '@/components/work/ProjectReliability';
import ProjectResponsibilities from '@/components/work/ProjectResponsibilities';
import ProjectSecurity from '@/components/work/ProjectSecurity';
import ProjectTechnologyIndex from '@/components/work/ProjectTechnologyIndex';
import ProjectWorkflow from '@/components/work/ProjectWorkflow';
import { getAdjacentProjects, getProjectBySlug, projects } from '@/data/projects';
import StructuredData from '@/components/seo/StructuredData';
import { absoluteUrl } from '@/lib/env';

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
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} - Nikhil A Mathew`,
      description: project.summary,
      images: project.cover?.src
        ? [
            {
              url: project.cover.src,
              width: project.cover.width,
              height: project.cover.height,
              alt: project.cover.alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} - Nikhil A Mathew`,
      description: project.summary,
      images: project.cover?.src ? [project.cover.src] : undefined,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();
  const { previous, next } = getAdjacentProjects(project);

  return (
    <main id="main-content" data-motion-theme={project.motionTheme ?? 'system'}>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.editorialTitle ?? project.title,
          description: project.summary,
          url: absoluteUrl(`/work/${project.slug}`),
          author: {
            '@type': 'Person',
            name: 'Nikhil A Mathew',
          },
          keywords: project.technologies.join(', '),
          image: project.cover?.src ? absoluteUrl(project.cover.src) : undefined,
        }}
      />
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectNarrative project={project} />
      <ProjectContext project={project} />
      <ProjectProblem project={project} />
      <ProjectResponsibilities project={project} />
      <ProjectArchitecture project={project} />
      <ProjectWorkflow project={project} />
      <ProjectDecisions project={project} />
      <ProjectSecurity project={project} />
      <ProjectReliability project={project} />
      <ProjectTechnologyIndex project={project} />
      <ProjectOutcomes project={project} />
      <ProjectGallery project={project} />
      <ProjectNavigation previous={previous} next={next} />
    </main>
  );
}
