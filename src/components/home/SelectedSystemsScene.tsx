import Link from 'next/link';
import SectionLabel from '@/components/ui/SectionLabel';
import { getProjectBySlug } from '@/data/projects';

const selectedSlugs = [
  'medical-imaging-infrastructure-blueprint',
  'automation-workflow-console',
  'secure-threat-detection-workflow',
  'computer-vision-detection-pipeline',
] as const;

const workMeta: Record<(typeof selectedSlugs)[number], string> = {
  'medical-imaging-infrastructure-blueprint':
    'Architecture / DICOM ingestion / PACS integration / 2026',
  'automation-workflow-console': 'Systems tooling / operational orchestration / 2026',
  'secure-threat-detection-workflow': 'Applied computer vision / real-time alerting / 2026',
  'computer-vision-detection-pipeline': 'Applied computer vision / detection pipeline / 2026',
};

export default function SelectedSystemsScene() {
  const selectedProjects = selectedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  if (!selectedProjects.length) {
    return null;
  }

  return (
    <section id="work" className="selected-systems page-container" aria-labelledby="work-title">
      <div className="selected-systems__intro">
        <div>
          <SectionLabel index="02">Selected Work</SectionLabel>
        </div>
        <div>
          <h2 id="work-title" className="selected-systems__heading">
            Systems shipped under real constraints.
          </h2>
          <p className="selected-systems__sub">
            Four projects, four different constraints - healthcare imaging boundaries, operational
            workflow, browser-side detection, and applied computer vision pipelines.
          </p>
        </div>
      </div>

      <div className="work-list">
        {selectedProjects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="work-row"
            data-cursor="project"
            aria-label={`View case study: ${project.title}`}
          >
            <span className="work-row__index">{String(index + 1).padStart(2, '0')}</span>
            <span className="work-row__body">
              <span className="work-row__title">{project.title}</span>
              <span className="work-row__meta">{workMeta[project.slug as keyof typeof workMeta]}</span>
            </span>
            <span className="work-row__arrow" aria-hidden="true">
              -&gt;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
