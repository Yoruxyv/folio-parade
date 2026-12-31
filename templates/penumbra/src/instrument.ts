import { cut } from "./optics";

// The frame is a fixed orthographic render. Its centre is at (380,532) in
// a 760 × 1180 plate. Show 30 leaves of the optical solid from in front
// of the bench. The light sees the full section set from the side.
const leaves = Array.from({ length: 30 }, (_, i) => {
  const y = 58 - i * 4;
  return { y, shapes: cut(y) };
});
const { sin, cos, PI, max } = Math;
const ink = (n: number) => {
  const h = max(0, n - 189);
  return (
    "rgb(" +
    Math.round(n + 14) +
    "," +
    Math.round(7 + n * 0.606 + h * 0.44) +
    "," +
    Math.round(5 + n * 0.229 + h * 0.82) +
    ")"
  );
};
export function mount(ctx: CanvasRenderingContext2D, t: number) {
  const angle = -0.84 + (t * PI) / 2,
    c = cos(angle),
    s = sin(angle);
  const light = -0.63 + 1.1 * t;
  ctx.setTransform(1.94, 0, 0, 1.94, 300, 240);
  ctx.clearRect(-156, -130, 312, 260);
  const band = (offset: number, gain: number) => {
    const g = ctx.createLinearGradient(-142 + offset, 0, 142 + offset, 0);
    for (const [x, n] of [
      [0, 38],
      [0.12, 116],
      [0.24, 44],
      [0.32, 62],
      [0.39, 246],
      [0.402, 150],
      [0.48, 68],
      [0.52, 43],
      [0.61, 98],
      [0.74, 169],
      [0.81, 327],
      [0.825, 278],
      [0.88, 106],
      [1, 43],
    ])
      g.addColorStop(x, ink(n * gain));
    return g;
  };
  const top = band(light * 85, 1.08),
    edge = band(light * 55 + 28, 1.7);
  for (const { y, shapes } of leaves) {
    const faces = shapes
      .map((shape) => {
        const pts = shape.map(([x, z]) => [x * c + z * s, x * s - z * c]);
        return { pts, depth: pts.reduce((n, p) => n + p[1], 0) / pts.length };
      })
      .sort((a, b) => a.depth - b.depth);
    for (const { pts } of faces) {
      const line = (d: number) => y * 0.987 + d * 0.158;
      ctx.beginPath();
      for (const [x, d] of pts) ctx.lineTo(x, line(d));
      ctx.closePath();
      ctx.fillStyle = top;
      ctx.fill();
      for (const [i, [a, u]] of pts.entries()) {
        const [b, v] = pts[(i + 1) % pts.length];
        if (a >= b) continue;
        const l = line(u),
          r = line(v);
        const normal = Math.atan2(u - v, b - a);
        const spot = max(0, cos(2 * normal - light - 0.25)) ** 20;
        const value =
          (0.97 + (u + v) * 0.001 + y * 0.001) *
          (1 + 0.97 * spot + 0.19 * sin(4 * normal));
        const side = ctx.createLinearGradient(a, l, b, r);
        const k = 52 + 34 * cos(normal * 2 + light) + 59 * spot;
        side.addColorStop(0, ink(value * (k + 15)));
        side.addColorStop(0.38, ink(value * (k + 46)));
        side.addColorStop(0.82, ink(value * k));
        side.addColorStop(1, ink(value * (k + 26)));
        ctx.beginPath();
        ctx.moveTo(a, l);
        ctx.lineTo(b, r);
        ctx.lineTo(b, r + 3.53);
        ctx.lineTo(a, l + 3.53);
        ctx.closePath();
        ctx.fillStyle = side;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(a, l);
        ctx.lineTo(b, r);
        ctx.strokeStyle = edge;
        ctx.lineWidth = 0.68;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(a, l + 3);
        ctx.lineTo(b, r + 3);
        ctx.strokeStyle = "rgba(39,13,4,.85)";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    }
  }
}
