export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  location: string;
  timezoneLabel: string;
  email?: string;
  bio: string;
  availability?: string;
  avatar?: string;
  socialLinks: SocialLink[];
}

export interface AvailabilityConfig {
  isOpenToWork: boolean;
  message: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectDecision {
  decision: string;
  reason: string;
  alternative?: string;
  tradeoff?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  group?: string;
  x: number;
  y: number;
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  label?: string;
  critical?: boolean;
}

export interface WorkflowStep {
  label: string;
  description: string;
}

export interface ProjectSecurityGroup {
  title: string;
  items: string[];
}

export interface TechnologyGroup {
  title: string;
  items: string[];
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  editorialTitle?: string;
  shortTitle: string;
  period: string;
  category: string;
  summary: string;
  introduction: string;
  role?: string;
  organization?: string;
  status?: string;
  platform?: string;
  context?: string[];
  problems?: string[];
  constraints?: string[];
  problem: string;
  responsibilities: string[];
  decisions?: ProjectDecision[];
  architecture: ArchitectureNode[];
  connections?: ArchitectureConnection[];
  workflow?: WorkflowStep[];
  security: string[];
  securityGroups?: ProjectSecurityGroup[];
  reliability?: string[];
  observability?: string[];
  technologies: string[];
  technologyGroups?: TechnologyGroup[];
  outcomes: string[];
  lessons?: string[];
  nextSteps?: string[];
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  repository?: string;
  liveUrl?: string;
  motionTheme?: 'system' | 'clinical' | 'signal' | 'inference' | 'archive';
  featured: boolean;
}

export type CapabilityCategory =
  | 'System Design'
  | 'Backend'
  | 'Cloud'
  | 'Security'
  | 'Medical Imaging'
  | 'Applied AI'
  | 'Interface'
  | 'Data';

export interface Capability {
  id: string;
  name: string;
  category: CapabilityCategory;
  summary: string;
  projectSlugs: string[];
  featured?: boolean;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  isPresent?: boolean;
  summary: string;
}
