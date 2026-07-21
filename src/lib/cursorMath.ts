export type CursorVelocity = {
  x: number;
  y: number;
};

export const SIGNAL_LENS = {
  dotRadius: 5.5,
  minWidth: 188,
  maxWidth: 220,
  minHeight: 154,
  maxHeight: 184,
  velocityStretch: 0.006,
  offsetFactor: 0.012,
  maxOffset: 12,
  rotationFactor: 0,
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
  const offsetX = clamp(-velocity.x * SIGNAL_LENS.offsetFactor, -SIGNAL_LENS.maxOffset, SIGNAL_LENS.maxOffset);
  const offsetY = clamp(-velocity.y * SIGNAL_LENS.offsetFactor, -SIGNAL_LENS.maxOffset, SIGNAL_LENS.maxOffset);

  return { width, height, offsetX, offsetY, rotation };
}
