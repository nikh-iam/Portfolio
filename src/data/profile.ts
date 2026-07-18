import type { AvailabilityConfig, Profile } from './types';

export const availability: AvailabilityConfig = {
  isOpenToWork: false,
  message: 'OPEN TO SELECT OPPORTUNITIES',
};

export const profile: Profile = {
  name: 'Nikhil A Mathew',
  shortName: 'Nikhil',
  role: 'Systems Software Engineer',
  location: 'Kerala, India',
  timezoneLabel: 'IST',
  email: 'mathewnikhil432@gmail.com',
  avatar: '/assets/images/nikhil_2.jpeg',
  bio: 'Software engineer building scalable backend platforms, realtime workflows, cloud-native systems, automation pipelines, and immersive interfaces across complex product domains.',
  availability: 'Available for select projects',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/nikhil-a-mathew' },
    { label: 'GitHub', href: 'https://github.com/nikh-iam' },
  ],
};
