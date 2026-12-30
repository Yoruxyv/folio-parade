// Each elevation contains one or more rectangular sections in the X,Y plane.
// The material is the intersection of two extruded cutouts. Orthographic light
// projects each section onto one line. Never dissolve between endpoint images.
type Span = [number, number];
function withoutHole(spans: Span[], left: number, right: number) {
  const out: Span[] = [];
  for (const [a, b] of spans) {
    if (b <= left || a >= right) out.push([a, b]);
    else {
      if (a < left) out.push([a, left]);
      if (b > right) out.push([right, b]);
    }
  }
  return out;
}
export function slips(z: number): Span[] {
  const edge = -25;
  const a = edge + z * 0.16;
  const b = a + 101;
  let pieces: Span[] = [];
  if (z >= -60 && z <= 58)
    pieces.push([a, b - (z < -32 ? (-32 - z) * 0.78 : 0)]);
  // An exposed corner of the second receipt, with a narrow band of light between.
  if (z >= -55 && z <= 53) {
    const left = -83 - z * 0.18 + Math.max(0, -39 - z);
    pieces.push([left, a - 5]);
    for (const row of [-25, -9, 7])
      if (Math.abs(z - row) < 2.65)
        pieces = withoutHole(pieces, left + 11, a - 12);
  }
  if (z >= 58) pieces.push([a, b]);
  if (z >= -60 && z < 55) {
    for (const [row, w] of [
      [-21, 65],
      [-4, 65],
      [13, 46],
      [31, 23],
    ])
      if (Math.abs(z - row) < 3)
        pieces = withoutHole(pieces, a + 15, a + 15 + w);
  }
  return pieces;
}
export function key(z: number): Span[] {
  const r = Math.sqrt(Math.max(0, 60 * 60 - z * z));
  const x = -52;
  const right = z >= -14 && z <= 13 ? 108 : x + r;
  let pieces: Span[] = [[x - r, right]];
  if (z > 13 && z < 39) pieces.push([83, 105]);
  if (z > 13 && z < 33) pieces.push([47, 66]);
  if (Math.abs(z) < 30) {
    const hole = Math.sqrt(30 * 30 - z * z);
    pieces = withoutHole(pieces, x - hole, x + hole);
  }
  return pieces;
}
export const sections = Array.from({ length: 180 }, (_, i) => {
  const z = (i + 0.5) / 1.5 - 60;
  return slips(z).flatMap(([a, b]) =>
    key(z)
      .filter(([c, d]) => d > c)
      .map(([c, d]) => [a, b, c, d]),
  );
});
export function project(angle: number) {
  const cs = Math.cos((Math.PI / 2) * angle),
    sn = Math.sin((Math.PI / 2) * angle);
  let d = "";
  for (let i = 0; i < sections.length; i++) {
    for (const [a, b, c, e] of sections[i]) {
      const l = Math.round((a * cs + c * sn) * 1.5),
        r = Math.round((b * cs + e * sn) * 1.5);
      // Reveal the lamination of the cartridge when both sets of cutouts overlap.
      const cut = i % 10 === 0 ? Math.sin(angle * Math.PI) ** 2 : 0;
      d +=
        "M" +
        l +
        " " +
        (i - 90) +
        "H" +
        r +
        "v" +
        (1.38 - cut * 1.1).toFixed(2) +
        "H" +
        l +
        "Z";
    }
  }
  return d;
}

// Abstract rings for portfolios with no featured incident.
export function orbit(t: number) {
  let d = "";
  for (let i = 0; i < 11; i++) {
    const rx = 14 + 83 * Math.abs(Math.sin(t * 1.4 + i * 0.135));
    const x = (i - 5) * (18 - 9 * t);
    for (const inset of [0, 4]) {
      const r = rx - inset,
        h = 112 - inset;
      d +=
        "M" +
        x +
        " " +
        -h +
        "a" +
        r +
        " " +
        h +
        " 0 1 1 0 " +
        2 * h +
        "a" +
        r +
        " " +
        h +
        " 0 1 1 0 " +
        -2 * h +
        "Z";
    }
  }
  return d;
}
