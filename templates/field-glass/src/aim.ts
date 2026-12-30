// The lens remains inside the plate, even when the target is at an edge.
export function aim(value: number, size: number, radius: number) {
  const target = Math.max(0, Math.min(value, size));
  const center = Math.max(radius, Math.min(size - radius, target));
  return { center, offset: radius - 2.45 * target };
}
