import SignalHeadline from '@/components/experience/SignalHeadline';
import SectionLabel from '@/components/ui/SectionLabel';
import { getProjectBySlug } from '@/data/projects';
import TechnicalTerritoryClient, { type TerritoryBand } from './TechnicalTerritoryClient';

const projectCodes = {
  IB: 'medical-imaging-infrastructure-blueprint',
  WC: 'automation-workflow-console',
  TD: 'secure-threat-detection-workflow',
  CV: 'computer-vision-detection-pipeline',
  OD: 'resource-operations-dashboard',
  HP: 'healthcare-operations-platform',
} as const;

const territoryBands: TerritoryBand[] = [
  {
    index: '01',
    title: 'Backend systems',
    statement: 'Application services, orchestration and secure integration boundaries.',
    technologies: [
      'Python',
      'FastAPI',
      'REST APIs',
      'WebSockets',
      'SQLAlchemy',
      'Microservices',
      'Authentication',
      'API Design',
    ],
    projectCodes: ['IB', 'WC', 'TD', 'HP'],
  },
  {
    index: '02',
    title: 'Cloud infrastructure',
    statement: 'Compute, storage and deployment foundations for production systems.',
    technologies: ['AWS', 'Docker', 'Docker Compose', 'Linux', 'Git'],
    projectCodes: ['IB', 'WC', 'HP'],
  },
  {
    index: '03',
    title: 'Healthcare technology',
    statement: 'Clinical data movement, imaging workflows and secure review infrastructure.',
    technologies: [
      'Healthcare Information Technology',
      'Medical Imaging',
      'DICOM',
      'Orthanc',
      'OHIF',
      'De-identification',
    ],
    projectCodes: ['IB', 'HP'],
  },
  {
    index: '04',
    title: 'Applied systems',
    statement: 'Recognition, similarity search and intelligent application interfaces.',
    technologies: ['Computer Vision', 'React.js', 'Java', 'SQL', 'MySQL'],
    projectCodes: ['TD', 'CV', 'OD', 'HP'],
  },
];

const projectsByCode: Record<string, { title: string; slug: string }> = {};

Object.entries(projectCodes).forEach(([code, slug]) => {
  const project = getProjectBySlug(slug);
  if (project) {
    projectsByCode[code] = { title: project.shortTitle ?? project.title, slug };
  }
});

export default function TechnicalTerritory() {
  return (
    <section id="capabilities" className="technical-territory page-container">
      <div className="technical-territory__grid">
        <div className="technical-territory__intro">
          <SectionLabel index="04">Technical Territory</SectionLabel>
          <div className="mt-5">
            <SignalHeadline
              id="skills"
              visibleLines={['Tools for', 'building', 'production', 'systems.']}
              alternateLines={['Tools for', 'fixing', 'production at', '3 AM.']}
              className="technical-territory__title"
              radius={220}
            />
          </div>
          <p className="technical-territory__copy">
            Technical credits, service index and systems inventory for backend platforms,
            healthcare workflows, cloud infrastructure and applied interfaces.
          </p>
        </div>

        <TechnicalTerritoryClient bands={territoryBands} projectsByCode={projectsByCode} />
      </div>
    </section>
  );
}
