import type { Capability } from './types';

export const capabilities: Capability[] = [
  { name: 'Python', category: 'Backend', usedIn: ['Threat Detection', 'Vision Pipeline'] },
  { name: 'Java', category: 'Backend', usedIn: ['Healthcare Platform'] },
  { name: 'React', category: 'Interface', usedIn: ['Operations Dashboard', 'Threat Detection'] },
  { name: 'SQL', category: 'Data', usedIn: ['Healthcare Platform', 'Operations Dashboard'] },
  { name: 'DICOM', category: 'Medical Imaging', usedIn: ['Imaging Blueprint'] },
  { name: 'Orthanc', category: 'Medical Imaging', usedIn: ['Imaging Blueprint'] },
  { name: 'AWS', category: 'Cloud', usedIn: ['Imaging Blueprint'] },
  { name: 'Docker', category: 'Cloud', usedIn: ['Imaging Blueprint'] },
  {
    name: 'Machine Learning',
    category: 'Applied AI',
    usedIn: ['Threat Detection', 'Vision Pipeline'],
  },
  { name: 'Dashboards', category: 'Systems', usedIn: ['Workflow Console', 'Operations Dashboard'] },
];
