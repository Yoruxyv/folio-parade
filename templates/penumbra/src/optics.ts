// Horizontal sections through three cuts. x and y are the two face-on views.
// The third cut is measured on x + y, the diagonal through the stock.
type Span = [number, number];
export type Point = [number, number];
function remove(spans: Span[], l: number, r: number) {
  const pieces: Span[] = [];
  for (const [a, b] of spans) {
    if (a < l) pieces.push([a, Math.min(b, l)]);
    if (b > r) pieces.push([Math.max(a, r), b]);
  }
  return pieces;
}
export function slips(z: number): Span[] {
  const a = -72 - z * 0.015,
    b = -8 - z * 0.055;
  const c = 6 + z * 0.025,
    d = 75 + z * 0.025;
  let p: Span[] = [
    [a, b],
    [c, d],
  ];
  for (const [row, l, r] of [
    [-40, 12, 50],
    [-22, 12, 49],
    [-4, 12, 41],
    [26, 31, 53],
  ]) {
    if (Math.abs(z - row) < 3.15) p = remove(p, a + l, a + r);
    if (Math.abs(z - row - 11) < 3.15) p = remove(p, c + l, c + r);
  }
  // Small teeth on the torn ends are also cuts through the stock.
  if (z > 54) {
    const h = (z - 54) * 0.79;
    for (const edge of [a, c]) {
      for (let k = 0; k < 6; k++) {
        const mid = edge + 6 + k * 11;
        p = remove(p, mid - h, mid + h);
      }
    }
  }
  return p;
}
export function key(z: number): Span[] {
  const r = Math.sqrt(Math.max(0, 60 * 60 - z * z)),
    x = -52;
  const neck = Math.abs(z) < 14;
  let p: Span[] = [[x - r, neck ? 106 : x + r]];
  if (z >= 14 && z < 41) p.push([86, 106]);
  if (z >= 14 && z < 34) p.push([54, 72]);
  if (Math.abs(z) < 26) {
    const hole = Math.sqrt(26 * 26 - z * z);
    p = remove(p, x - hole, x + hole);
  }
  return p;
}
function escutcheon(z: number): Span[] {
  const x = -43,
    corner = Math.max(0, Math.abs(z) - 51);
  const w = 69 + Math.sqrt(9 ** 2 - corner ** 2);
  const p: Span[] = [[x - w, x + w]];
  const r = Math.abs(z + 13);
  let hole = r < 19 ? Math.sqrt(19 ** 2 - r * r) * Math.SQRT2 : 0;
  if (z >= -5 && z < 33) hole = Math.max(hole, 12 + z * 0.22);
  return hole ? remove(p, x - hole, x + hole) : p;
}
// Clip a convex polygon by one side of a diagonal plane.
function clip(p: Point[], k: number, side: number) {
  const result: Point[] = [];
  p.forEach(([x, y], i) => {
    const [u, v] = p[(i + 1) % p.length],
      a = (x + y - k) * side,
      b = (u + v - k) * side;
    if (a >= 0) result.push([x, y]);
    if (a < 0 !== b < 0) {
      const t = a / (a - b);
      result.push([x + t * (u - x), y + t * (v - y)]);
    }
  });
  return result;
}
export function cut(z: number) {
  const plates: Point[][] = [];
  for (const [a, b] of slips(z))
    for (const [c, d] of key(z))
      for (const [l, r] of escutcheon(z)) {
        const p = clip(
          clip(
            [
              [a, c],
              [b, c],
              [b, d],
              [a, d],
            ],
            l,
            1,
          ),
          r,
          -1,
        );
        if (p.length > 2) plates.push(p);
      }
  return plates;
}
export const sections = Array.from({ length: 240 }, (_, i) =>
  cut((i + 0.5) / 2 - 60),
);
export function forEachSpan(
  t: number,
  span: (l: number, r: number, z: number) => void,
) {
  const x = Math.cos((t * Math.PI) / 2),
    y = Math.sin((t * Math.PI) / 2);

  sections.forEach((row, i) => {
    for (const polygon of row) {
      let l = Infinity,
        r = -Infinity;
      for (const [u, v] of polygon) {
        const p = u * x + v * y;
        l = Math.min(l, p);
        r = Math.max(r, p);
      }
      span(l, r, i / 2 - 60);
    }
  });
}
export function project(t: number) {
  let d = "";
  forEachSpan(t, (l, r, z) => {
    d +=
      "M" +
      l.toFixed(1) +
      " " +
      z +
      "H" +
      r.toFixed(1) +
      "v.64H" +
      l.toFixed(1) +
      "Z";
  });
  return d;
}
