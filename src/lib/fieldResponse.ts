export type FieldResponseInput = {
  point: number;
  origin: number;
  radius: number;
  maxShift: number;
};

export type GridAttractionInput = {
  pointX: number;
  pointY: number;
  pointerX: number;
  pointerY: number;
  radius: number;
  maxDisplacement: number;
  strength: number;
};

export type GridAttractionTarget = {
  x: number;
  y: number;
  influence: number;
};

export type ElasticOffset = {
  value: number;
  velocity: number;
};

export const GRID_ATTRACTION = {
  radius: 190,
  maxDisplacement: 11,
  strength: 0.23,
  stiffness: 0.13,
  damping: 0.82,
  velocityBoost: 0.15,
  centerLag: 0.018,
  maxCenterLag: 12,
  settleOffsetEpsilon: 0.02,
  settleVelocityEpsilon: 0.01,
  sampleSpacing: 36,
  opacityBoost: 0.06,
} as const;

export function getFieldFalloff(distance: number, radius: number) {
  if (radius <= 0) return 0;
  return Math.max(0, 1 - distance / radius);
}

export function getFieldBend({ point, origin, radius, maxShift }: FieldResponseInput) {
  const distance = Math.abs(origin - point);
  const falloff = getFieldFalloff(distance, radius);
  const direction = origin < point ? -1 : 1;
  return falloff * maxShift * direction;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(value: number) {
  return value * value * (3 - 2 * value);
}

export function getGridAttractionTarget({
  pointX,
  pointY,
  pointerX,
  pointerY,
  radius,
  maxDisplacement,
  strength,
}: GridAttractionInput): GridAttractionTarget {
  const dx = pointerX - pointX;
  const dy = pointerY - pointY;
  const distance = Math.hypot(dx, dy);

  if (distance <= 0.0001 || distance >= radius || radius <= 0) {
    return { x: 0, y: 0, influence: 0 };
  }

  const normalized = clamp(1 - distance / radius, 0, 1);
  const influence = smoothstep(normalized);
  const displacement = clamp(maxDisplacement * influence * strength, 0, maxDisplacement);

  return {
    x: (dx / distance) * displacement,
    y: (dy / distance) * displacement,
    influence,
  };
}

export function stepElasticOffset(
  current: number,
  velocity: number,
  target: number,
  stiffness: number,
  damping: number
): ElasticOffset {
  const nextVelocity = (velocity + (target - current) * stiffness) * damping;
  return {
    value: current + nextVelocity,
    velocity: nextVelocity,
  };
}
