// Image points are stored as percentages of the full, unrotated source.
export type Point = { x: number; y: number };

export function clamp(value: number, size = 100) {
  return Math.max(0, Math.min(size, value));
}

// Keep the frame on the page. Translate the enlarged copy independently
// so a target near an edge still sits exactly under the sight.
export function aim(value: number, size: number, radius: number, zoom = 2.45) {
  const target = clamp(value, size);
  const center = Math.max(radius, Math.min(size - radius, target));
  return { center, offset: radius - zoom * target };
}

export function geometry(
  point: Point,
  width: number,
  height: number,
  sourceWidth: number,
) {
  // Cap raster enlargement at one original pixel per CSS pixel.
  // A zero sourceWidth indicates vector artwork.
  const zoom = sourceWidth
    ? Math.max(1, Math.min(4, Math.floor((10 * sourceWidth) / width) / 10))
    : 3;
  const radius = Math.min(148, width * 0.19, height * 0.305);
  const x = aim((point.x * width) / 100, width, radius, zoom);
  const y = aim((point.y * height) / 100, height, radius, zoom);
  return { radius, zoom, x, y };
}

export function validPoint({ x, y }: Point) {
  return [x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 100);
}
