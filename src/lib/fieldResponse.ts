export type FieldResponseInput = {
  point: number;
  origin: number;
  radius: number;
  maxShift: number;
};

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
