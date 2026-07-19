import { projects } from './projects';

export interface PortfolioSkill {
  id: string;
  name: string;
  summary: string;
  projectSlugs: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  skills: PortfolioSkill[];
}

const allProjectSlugs = new Set(projects.map((project) => project.slug));

function skill(id: string, name: string, summary: string, projectSlugs: string[]): PortfolioSkill {
  const invalidSlug = projectSlugs.find((slug) => !allProjectSlugs.has(slug));
  if (invalidSlug) {
    throw new Error(`Invalid project slug "${invalidSlug}" for skill "${name}"`);
  }

  return { id, name, summary, projectSlugs };
}

export const skillGroups: SkillGroup[] = [
  {
    index: '01',
    title: 'Backend Engineering',
    skills: [
      skill(
        'backend-engineer',
        'Backend Engineer',
        'Backend ownership across workflow services, clinical operations modules, and system boundaries.',
        ['healthcare-operations-platform', 'automation-workflow-console']
      ),
      skill(
        'python',
        'Python',
        'Backend services, classification workflows, and computer-vision processing paths.',
        ['secure-threat-detection-workflow', 'computer-vision-detection-pipeline']
      ),
      skill(
        'rest-apis',
        'REST APIs',
        'API boundaries for review surfaces, workflow state, and client-facing system behavior.',
        ['automation-workflow-console', 'secure-threat-detection-workflow']
      ),
      skill(
        'microservices',
        'Microservices',
        'Service-boundary thinking for ingestion, validation, review, and operational workflows.',
        ['medical-imaging-infrastructure-blueprint', 'automation-workflow-console']
      ),
      skill(
        'api-design',
        'API Design',
        'Designed interfaces around state, access boundaries, and reviewable system behavior.',
        ['automation-workflow-console', 'secure-threat-detection-workflow']
      ),
      skill(
        'sqlalchemy',
        'SQLAlchemy',
        'Python data-access modeling for backend persistence and workflow-oriented records.',
        ['secure-threat-detection-workflow']
      ),
    ],
  },
  {
    index: '02',
    title: 'Healthcare Technology',
    skills: [
      skill(
        'healthcare-it',
        'Healthcare Information Technology',
        'Clinical workflow modeling around records, imaging, privacy, and operational handoffs.',
        ['healthcare-operations-platform', 'medical-imaging-infrastructure-blueprint']
      ),
      skill(
        'medical-imaging',
        'Medical Imaging',
        'Imaging workflow boundaries for ingestion, archive, metadata handling, and viewer access.',
        ['medical-imaging-infrastructure-blueprint']
      ),
      skill(
        'authentication',
        'Authentication',
        'Access-control thinking around review workflows, security events, and clinical data boundaries.',
        ['secure-threat-detection-workflow', 'healthcare-operations-platform']
      ),
    ],
  },
  {
    index: '03',
    title: 'Cloud Infrastructure',
    skills: [
      skill(
        'aws',
        'Amazon Web Services',
        'Cloud deployment boundaries for healthcare and backend system architecture.',
        ['medical-imaging-infrastructure-blueprint']
      ),
      skill(
        'docker',
        'Docker',
        'Containerized runtime boundaries for repeatable backend and infrastructure behavior.',
        ['medical-imaging-infrastructure-blueprint', 'automation-workflow-console']
      ),
      skill(
        'docker-compose',
        'Docker Compose',
        'Local multi-service orchestration for repeatable development and service wiring.',
        ['medical-imaging-infrastructure-blueprint', 'automation-workflow-console']
      ),
      skill(
        'linux',
        'Linux',
        'Server-oriented development and operational environment familiarity.',
        ['medical-imaging-infrastructure-blueprint', 'automation-workflow-console']
      ),
      skill(
        'git',
        'Git',
        'Version-controlled project work across portfolio systems and implementation studies.',
        ['automation-workflow-console', 'resource-operations-dashboard']
      ),
    ],
  },
  {
    index: '04',
    title: 'System Architecture',
    skills: [
      skill(
        'system-design',
        'System Design',
        'Structured thinking around workflow state, security boundaries, failure paths, and operational review.',
        [
          'medical-imaging-infrastructure-blueprint',
          'automation-workflow-console',
          'secure-threat-detection-workflow',
        ]
      ),
    ],
  },
  {
    index: '05',
    title: 'Data Systems',
    skills: [
      skill(
        'mysql',
        'MySQL',
        'Relational storage for healthcare records, operational state, and administrative workflows.',
        ['healthcare-operations-platform']
      ),
      skill(
        'sql',
        'SQL',
        'Relational modeling for records, dashboards, workflow history, and reporting-ready structures.',
        ['healthcare-operations-platform', 'resource-operations-dashboard']
      ),
    ],
  },
  {
    index: '06',
    title: 'Applied Interfaces',
    skills: [
      skill(
        'computer-vision',
        'Computer Vision',
        'Image-based classification workflows connected to application review states.',
        ['computer-vision-detection-pipeline']
      ),
      skill(
        'react',
        'React.js',
        'Operational interfaces for dashboards, review flows, and repeated system use.',
        ['resource-operations-dashboard', 'secure-threat-detection-workflow']
      ),
      skill('java', 'Java', 'Backend workflow modules and clinical operations structures.', [
        'healthcare-operations-platform',
      ]),
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.skills);
