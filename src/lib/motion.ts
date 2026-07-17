export const motionEase = [0.16, 1, 0.3, 1] as const;

export const revealTransition = {
  duration: 0.7,
  ease: motionEase,
};

export const viewportOnce = {
  once: true,
  amount: 0.28,
} as const;

export const staggerInterval = 0.14;
