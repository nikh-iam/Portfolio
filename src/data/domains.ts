import { projects } from './projects';

export interface EngineeringDomain {
  id: string;
  index: string;
  title: string;
  statement: string;
  responsibilities: string[];
  technologies: string[];
  projectSlugs: string[];
  desktopPosition: {
    x: number;
    y: number;
  };
}

const projectSlugSet = new Set(projects.map((project) => project.slug));

function validSlugs(slugs: string[]) {
  return slugs.filter((slug) => projectSlugSet.has(slug));
}

export const engineeringDomains: EngineeringDomain[] = [
  {
    id: 'healthcare-systems',
    index: '01',
    title: 'Healthcare Systems',
    statement:
      'Clinical workflows need structured records, predictable handoffs, and privacy-aware defaults.',
    responsibilities: [
      'Modeled clinical workflow boundaries.',
      'Mapped healthcare data sensitivity into system behavior.',
      'Kept operational state understandable for administrative users.',
    ],
    technologies: ['Java', 'SQL', 'Healthcare workflows', 'Record modules'],
    projectSlugs: validSlugs([
      'healthcare-operations-platform',
      'medical-imaging-infrastructure-blueprint',
    ]),
    desktopPosition: { x: 28, y: 22 },
  },
  {
    id: 'medical-imaging',
    index: '02',
    title: 'Medical Imaging',
    statement:
      'Imaging systems depend on controlled ingestion, validation, archive boundaries, and viewer access.',
    responsibilities: [
      'Mapped DICOM ingestion and archive responsibilities.',
      'Defined validation, quarantine, metadata, and viewer boundaries.',
      'Used sanitized architecture labels for public documentation.',
    ],
    technologies: ['DICOM', 'Orthanc', 'OHIF', 'PACS / viewer boundaries'],
    projectSlugs: validSlugs(['medical-imaging-infrastructure-blueprint']),
    desktopPosition: { x: 72, y: 20 },
  },
  {
    id: 'backend-architecture',
    index: '03',
    title: 'Backend Architecture',
    statement:
      'Backend systems become maintainable when workflows, data ownership, and failure states are explicit.',
    responsibilities: [
      'Designed workflow state models.',
      'Separated visibility surfaces from command surfaces.',
      'Connected interface behavior to backend decision points.',
    ],
    technologies: ['Python', 'Java', 'APIs', 'SQL', 'Node.js'],
    projectSlugs: validSlugs([
      'automation-workflow-console',
      'secure-threat-detection-workflow',
      'healthcare-operations-platform',
      'resource-operations-dashboard',
    ]),
    desktopPosition: { x: 18, y: 56 },
  },
  {
    id: 'cloud-infrastructure',
    index: '04',
    title: 'Cloud Infrastructure',
    statement:
      'Deployment boundaries and repeatable runtime environments keep systems easier to operate.',
    responsibilities: [
      'Outlined deployable service boundaries.',
      'Framed cloud-ready healthcare infrastructure constraints.',
      'Used containerized runtime thinking where project data supports it.',
    ],
    technologies: ['AWS', 'Docker', 'Cloud deployment boundaries'],
    projectSlugs: validSlugs(['medical-imaging-infrastructure-blueprint']),
    desktopPosition: { x: 82, y: 55 },
  },
  {
    id: 'security',
    index: '05',
    title: 'Security',
    statement:
      'Security work shows up in routing, access boundaries, audit paths, and failure containment.',
    responsibilities: [
      'Minimized exposed user and healthcare data.',
      'Separated sensitive production details from public diagrams.',
      'Mapped detection and audit paths into reviewable workflows.',
    ],
    technologies: ['Secure ingestion', 'Auditability', 'PHI minimization', 'Detection workflows'],
    projectSlugs: validSlugs([
      'medical-imaging-infrastructure-blueprint',
      'secure-threat-detection-workflow',
      'healthcare-operations-platform',
    ]),
    desktopPosition: { x: 34, y: 82 },
  },
  {
    id: 'applied-ai',
    index: '06',
    title: 'Applied AI',
    statement:
      'Model work becomes useful when inference is connected to product state and review paths.',
    responsibilities: [
      'Connected classification workflows to reviewable outputs.',
      'Modeled inference as a workflow stage.',
      'Separated prediction feedback from raw model internals.',
    ],
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Classification workflows'],
    projectSlugs: validSlugs([
      'secure-threat-detection-workflow',
      'computer-vision-detection-pipeline',
    ]),
    desktopPosition: { x: 68, y: 82 },
  },
];
