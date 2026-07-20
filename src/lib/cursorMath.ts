export type CursorVelocity = {
  x: number;
  y: number;
};

export const SIGNAL_LENS = {
  dotRadius: 5.5,
  minWidth: 280,
  maxWidth: 320,
  minHeight: 156,
  maxHeight: 190,
  velocityStretch: 0.014,
  rotationFactor: 0.045,
} as const;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function getLensShape(velocity: CursorVelocity) {
  const speedX = Math.abs(velocity.x);
  const speedY = Math.abs(velocity.y);
  const width = clamp(
    SIGNAL_LENS.minWidth + speedX * SIGNAL_LENS.velocityStretch,
    SIGNAL_LENS.minWidth,
    SIGNAL_LENS.maxWidth
  );
  const height = clamp(
    SIGNAL_LENS.minHeight + speedY * SIGNAL_LENS.velocityStretch,
    SIGNAL_LENS.minHeight,
    SIGNAL_LENS.maxHeight
  );
  const rotation = clamp(
    Math.atan2(velocity.y, velocity.x || 0.001) * SIGNAL_LENS.rotationFactor,
    -0.18,
    0.18
  );

  return { width, height, rotation };
}
