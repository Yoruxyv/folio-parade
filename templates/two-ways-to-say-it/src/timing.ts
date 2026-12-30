export const clamp = (t: number) => Math.min(1, Math.max(0, t));
export function ease(t: number) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}

export function slatAngle(t: number, index: number, reverse = false) {
  const order = reverse ? 8 - index : index;
  const u = clamp((t - 0.38 - order * 0.102) / 0.84);
  const bounce =
    u > 0.72
      ? Math.sin(((u - 0.72) * Math.PI) / 0.28) *
        Math.sin(((u - 0.72) * 2 * Math.PI) / 0.28)
      : 0;
  return (reverse ? -1 : 1) * (180 * ease(u) + bounce * 5);
}
export function travel(t: number) {
  return (
    4 * ease((t - 0.35) / 0.065) * (1 - ease((t - 0.415) / 0.145)) -
    1.2 * ease((t - 0.54) / 0.09) * (1 - ease((t - 0.63) / 0.21))
  );
}
