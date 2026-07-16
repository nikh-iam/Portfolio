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

export interface ProjectMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  period: string;
  category: string;
  summary: string;
  introduction: string;
  problem: string;
  responsibilities: string[];
  architecture: string[];
  security: string[];
  technologies: string[];
  outcomes: string[];
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  repository?: string;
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
