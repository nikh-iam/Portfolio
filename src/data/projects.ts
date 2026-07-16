import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'medical-imaging-infrastructure-blueprint',
    index: '02.01',
    title: 'Medical Imaging Infrastructure Blueprint',
    shortTitle: 'Imaging Blueprint',
    period: '2026',
    category: 'Domain Architecture Study',
    summary:
      'A domain-specific architecture study for DICOM ingestion, viewer integration, audit-aware access, and cloud-ready imaging workflows.',
    introduction:
      'A healthcare imaging architecture study focused on reliable movement of large diagnostic studies through specialized systems.',
    problem:
      'Large imaging studies need reliable movement through specialized systems without losing privacy, traceability, or viewer performance.',
    responsibilities: [
      'Mapped system topology and imaging workflow boundaries.',
      'Outlined compliance concerns and deployment responsibilities.',
      'Defined viewer, archive, metadata, and audit boundaries.',
    ],
    architecture: [
      'DICOM gateway',
      'Orthanc archive',
      'OHIF viewer',
      'Secure API layer',
      'Metadata service',
      'Audit logs',
      'Cloud deployment boundaries',
    ],
    security: [
      'Privacy-aware access control',
      'Auditability',
      'PHI minimization',
      'Controlled image-study routing',
    ],
    technologies: ['DICOM', 'Orthanc', 'OHIF', 'AWS', 'Security'],
    outcomes: [
      'Demonstrates healthcare workflow architecture.',
      'Shows infrastructure thinking beyond interface implementation.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1583912267550-d44c6c8f7fb1',
      alt: 'Medical imaging workstation with diagnostic scans on monitors in a clinical room',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: true,
  },
  {
    slug: 'automation-workflow-console',
    index: '02.02',
    title: 'Automation Workflow Console',
    shortTitle: 'Workflow Console',
    period: '2026',
    category: 'Developer Tooling Blueprint',
    summary:
      'A system concept for coordinating recurring jobs, operational checks, deployment notes, and human-readable workflow status.',
    introduction:
      'An internal tooling concept for making automation state visible and reviewable across engineering workflows.',
    problem:
      'Engineering teams often lose time moving between scripts, logs, dashboards, and deployment context.',
    responsibilities: [
      'Defined the workflow model.',
      'Mapped dashboard information architecture.',
      'Outlined event states and automation control surfaces.',
    ],
    architecture: [
      'Job registry',
      'Execution timeline',
      'Status API',
      'Notification layer',
      'Operational review dashboard',
    ],
    security: [
      'Separated command surfaces from visibility surfaces.',
      'Kept action history traceable.',
    ],
    technologies: ['Automation', 'Dashboards', 'APIs', 'Developer Tools'],
    outcomes: [
      'Signals developer experience and automation systems thinking.',
      'Frames scripts and jobs as observable product workflows.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      alt: 'Analytics dashboard screens with charts and operational metrics',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: true,
  },
  {
    slug: 'secure-threat-detection-workflow',
    index: '02.03',
    title: 'Secure Threat Detection Workflow',
    shortTitle: 'Threat Detection',
    period: '2024',
    category: 'Realtime Security System',
    summary:
      'A realtime detection workflow that pairs browser-side signals with backend classification, alert delivery, and operational review paths.',
    introduction:
      'A realtime security workflow designed to detect risky phishing patterns before unsafe user action.',
    problem:
      'Users needed fast phishing detection before unsafe actions happened, without making the experience feel heavy or slow.',
    responsibilities: [
      'Designed detection flow and backend logic.',
      'Integrated extension behavior with alerts.',
      'Built review paths for user-facing detection events.',
    ],
    architecture: [
      'Browser extension signal capture',
      'ML-backed classification service',
      'Notification pipeline',
      'Web dashboard for review',
    ],
    security: [
      'Minimized exposed user data.',
      'Kept detection pathways explicit.',
      'Treated alerts as auditable events.',
    ],
    technologies: ['Python', 'ML', 'Browser Extension', 'Web App'],
    outcomes: [
      'Demonstrates realtime security thinking.',
      'Shows practical AI integration around backend workflows.',
    ],
    cover: {
      src: 'https://img.rocket.new/generatedImages/rocket_gen_img_131031e15-1773058686870.png',
      alt: 'Abstract cybersecurity visualization with dark light waves',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: true,
  },
  {
    slug: 'computer-vision-detection-pipeline',
    index: '02.04',
    title: 'Computer Vision Detection Pipeline',
    shortTitle: 'Vision Pipeline',
    period: '2023',
    category: 'AI / Computer Vision System',
    summary:
      'An image-based detection system focused on ingesting visual evidence, classifying risk, and returning actionable results.',
    introduction:
      'A computer vision workflow that turns field images into classification results through a structured inference path.',
    problem:
      'Field teams need reliable visual classification without manually comparing images against large reference sets.',
    responsibilities: [
      'Handled model workflow.',
      'Prepared data and inference paths.',
      'Built the application surface around detection results.',
    ],
    architecture: [
      'Image upload pipeline',
      'Model inference layer',
      'Classification output',
      'Feedback loop for improving predictions',
    ],
    security: ['Scoped data handling.', 'Traceable processing boundaries for uploaded evidence.'],
    technologies: ['Python', 'Computer Vision', 'ML', 'Agriculture'],
    outcomes: [
      'Shows experience turning ML models into usable operational systems.',
      'Connects applied AI to reviewable product workflows.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1652251082015-940ac0259574',
      alt: 'Green wheat field under blue sky',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: false,
  },
  {
    slug: 'resource-operations-dashboard',
    index: '02.05',
    title: 'Resource Operations Dashboard',
    shortTitle: 'Operations Dashboard',
    period: '2023',
    category: 'Operational Product System',
    summary:
      'A structured operations dashboard for tracking resources, records, and decision points across a distributed workflow.',
    introduction:
      'An operational dashboard for resource tracking, record management, and repeated decision support.',
    problem:
      'Operational users needed a clear way to manage records, compare resources, and reduce fragmented manual tracking.',
    responsibilities: [
      'Built dashboard UI.',
      'Modeled data workflows.',
      'Defined interaction patterns for repeated operational use.',
    ],
    architecture: [
      'React dashboard',
      'Backend data model',
      'Resource records',
      'Role-oriented views',
      'Reporting-ready structures',
    ],
    security: [
      'Separated data concerns.',
      'Supported predictable access patterns for operational users.',
    ],
    technologies: ['React', 'Node.js', 'Database', 'Dashboard'],
    outcomes: [
      'Highlights dashboard thinking and data modeling.',
      'Shows interfaces designed for repeated operational work.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1651949468474-283980f5e8b2',
      alt: 'Overhead view of vibrant green farm rows',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: false,
  },
  {
    slug: 'healthcare-operations-platform',
    index: '02.06',
    title: 'Healthcare Operations Platform',
    shortTitle: 'Healthcare Platform',
    period: '2022',
    category: 'Clinical Workflow System',
    summary:
      'A healthcare workflow platform for patient records, scheduling, staff coordination, and structured clinical operations.',
    introduction:
      'A healthcare workflow system for organizing patient records, appointments, staff actions, and administrative review.',
    problem:
      'Healthcare offices need dependable workflows where patient data, appointments, and staff actions stay organized.',
    responsibilities: [
      'Designed backend structure.',
      'Built database layer and workflow modules.',
      'Modeled system behavior around clinical operations.',
    ],
    architecture: [
      'Java backend',
      'SQL persistence',
      'Patient record modules',
      'Appointment flows',
      'Administrative coordination views',
    ],
    security: [
      'Privacy-aware record handling.',
      'Structured access expectations.',
      'Healthcare data sensitivity considered in workflow design.',
    ],
    technologies: ['Java', 'SQL', 'Healthcare', 'Management'],
    outcomes: [
      'Shows backend and data principles in a regulated operational domain.',
      'Connects clinical workflow needs to structured software behavior.',
    ],
    cover: {
      src: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c55f3d24-1767737859940.png',
      alt: 'Clean modern hospital corridor',
      width: 1600,
      height: 1000,
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    featured: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);
