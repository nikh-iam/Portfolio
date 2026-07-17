export type MotionMode = 'full' | 'reduced' | 'static';
export type MotionTheme = 'system' | 'clinical' | 'signal' | 'inference' | 'archive';

export const MOTION_MODE_STORAGE_KEY = 'grid-anomaly-motion-mode';
export const PRELOADER_SESSION_KEY = 'grid-anomaly-calibrated';

export const principleAnomaly = 'SURPRISES\nBELONG\nIN BIRTHDAYS,\nNOT ERROR\nHANDLING.';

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
    maskRadius: 210,
    pathDash: '1 0',
  },
  clinical: {
    transitionDuration: 680,
    gridResponse: 0.82,
    maskRadius: 200,
    pathDash: '1 0',
  },
  signal: {
    transitionDuration: 560,
    gridResponse: 1.18,
    maskRadius: 220,
    pathDash: '6 8',
  },
  inference: {
    transitionDuration: 700,
    gridResponse: 1.08,
    maskRadius: 230,
    pathDash: '2 7',
  },
  archive: {
    transitionDuration: 580,
    gridResponse: 0.9,
    maskRadius: 205,
    pathDash: '12 10',
  },
};
