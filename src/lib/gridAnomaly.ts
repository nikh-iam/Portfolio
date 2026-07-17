export type MotionMode = 'full' | 'reduced' | 'static';
export type MotionTheme = 'system' | 'clinical' | 'signal' | 'inference' | 'archive';

export const MOTION_MODE_STORAGE_KEY = 'grid-anomaly-motion-mode';
export const PRELOADER_SESSION_KEY = 'grid-anomaly-calibrated';

export const hiddenMessages = {
  hero: 'AND DEBUGGING THEM IN THE UNREAL HOURS.',
  profile: 'BECAUSE "IT WORKS ON MY MACHINE" IS NOT AN ARCHITECTURE.',
  capabilities: 'NOT BY HOW MANY LOGOS FIT INSIDE A SKILLS SECTION.',
  systemMap: 'ONE "SMALL CHANGE" HAS ENTERED THE PIPELINE.',
  principles: 'SURPRISES BELONG IN BIRTHDAYS, NOT ERROR HANDLING.',
  contact: 'OR AT LEAST ONE WITH USEFUL LOGS.',
} as const;

export const motionThemes: Record<
  MotionTheme,
  {
    transitionDuration: number;
    gridResponse: number;
    maskRadius: number;
    pathDash: string;
  }
> = {
  system: {
    transitionDuration: 620,
    gridResponse: 1,
    maskRadius: 120,
    pathDash: '1 0',
  },
  clinical: {
    transitionDuration: 680,
    gridResponse: 0.82,
    maskRadius: 105,
    pathDash: '1 0',
  },
  signal: {
    transitionDuration: 560,
    gridResponse: 1.18,
    maskRadius: 135,
    pathDash: '6 8',
  },
  inference: {
    transitionDuration: 700,
    gridResponse: 1.08,
    maskRadius: 150,
    pathDash: '2 7',
  },
  archive: {
    transitionDuration: 580,
    gridResponse: 0.9,
    maskRadius: 115,
    pathDash: '12 10',
  },
};
