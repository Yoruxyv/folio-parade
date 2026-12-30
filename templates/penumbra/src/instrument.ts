import { sections } from "./optics.ts";
// Camera space is right, down, toward the observer. Dimensions are in dial units.
type Point = [number, number, number];
type Surface = { verts: Point[]; rough: number };
const { sin, cos, PI, pow, max } = Math;
function forge() {
  const plates: Surface[] = [];
  const face = (verts: Point[], rough: number) => plates.push({ verts, rough });
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    finish = 1,
  ) {
    const row = (u: number): Point[] => [
      [x - w / 2, u, z - d / 2],
      [x - w / 2, u, z + d / 2],
      [x + w / 2, u, z + d / 2],
      [x + w / 2, u, z - d / 2],
    ];
    join(row(y - h / 2), row(y + h / 2), finish);
  }
  function join(a: Point[], b: Point[], rough: number) {
    face(a.slice().reverse(), rough);
    face(b, rough);
    a.forEach((v, j) => {
      const k = (j + 1) % a.length;
      face([v, a[k], b[k], b[j]], rough);
    });
  }
  // Turned collars and the open meridian. The second axis tilts through the first.
  function turn(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    inner = 0,
    tilt = 0,
    twist = 0,
    finish = 1,
    start = 0,
    sweep = 2 * PI,
  ) {
    const N = r > 60 ? 68 : r > 10 ? 30 : 14;
    const vertex = (t: number, s: number, v: number): Point => {
      const a = s * cos(t),
        b = v * cos(tilt) - s * sin(t) * sin(tilt),
        c = v * sin(tilt) + s * sin(t) * cos(tilt);
      return [
        x + a * cos(twist) + c * sin(twist),
        y + b,
        z + c * cos(twist) - a * sin(twist),
      ];
    };
    const points = (t: number) => [
      vertex(t, r, -h / 2),
      vertex(t, r, h / 2),
      vertex(t, inner, h / 2),
      vertex(t, inner, -h / 2),
    ];
    let last = points(start);
    for (let i = 1; i <= N; i++) {
      const next = points(start + (sweep * i) / N);
      for (let j = 0; j < 4; j++) {
        if (j === 2 && !inner) continue;
        const k = (j + 1) % 4;
        face([last[j], last[k], next[k], next[j]], finish);
      }
      last = next;
    }
  }
  // Dark stepped foot, offset structural spine and instrument rail.
  for (const [y, r, h, f] of [
    [660, 126, 19, 0.48],
    [648, 122, 5, 1.25],
    [639, 104, 13, 0.65],
    [630, 101, 4, 1.2],
    [623, 64, 10, 0.75],
    [612, 41, 15, 0.9],
    [600, 37, 7, 1.25],
  ])
    turn(0, y, 0, r, h, 0, 0, 0, f);
  turn(0, 550, 0, 25, 102);
  for (let i = 0; i < 9; i++) turn(0, 547 + i * 5, 0, 29, 2, 0, 0, 0, 1.3);
  turn(0, 501, 0, 85, 9);
  turn(0, 495, 0, 80, 3, 0, 0, 0, 0.55);
  box(-69, 306, -55, 28, 383, 32, 0.68);
  box(-69, 300, -37, 18, 405, 4, 1.3);
  for (let i = 0; i < 7; i++)
    box(52 + 8 * i, 414 - i * 9, -49, 5, 159 + 18 * i, 10, 0.93);
  for (let i = 0; i < 4; i++) box(20, 434 + i * 13, -39, 201, 4, 45);
  box(-22, 125, -54, 154, 13, 52);
  turn(0, 225, 0, 9, 223);
  turn(0, 413, 0, 10, 160);
  turn(0, 318, 0, 177, 27, 162, PI / 2, -0.41, 1.13);
  turn(0, 318, 0, 156, 11, 150, PI / 2, 0.94, 0.95);
  turn(0, 318, 0, 192, 3, 190, PI / 2, -0.41, 1.25, -0.7, 4.1);
  for (const y of [135, 161, 214, 416, 474, 500]) {
    turn(0, y, 0, 23, 12);
    turn(0, y - 7, 0, 25, 2, 0, 0, 0, 1.4);
  }
  turn(0, 102, 0, 5, 60);
  turn(0, 93, 0, 19, 14);
  turn(0, 86, 0, 21, 3, 0, 0, 0, 1.3);
  for (let i = 0; i < 18; i++) box(-102 + i * 6, 214 - i * 5, -74, 10, 5, 64);
  // The cartridge uses every ninth elevation of the same two intersected extrusions as the projection.
  for (let i = 4; i < sections.length; i += 9) {
    for (const [a, b, c, d] of sections[i]) {
      box(
        (a + b) * 0.49,
        318 + (i - 90) * 0.85,
        -(c + d) * 0.49,
        (b - a) * 0.98,
        6.2,
        (d - c) * 0.98,
        i % 4 === 0 ? 0.94 : 1.07,
      );
    }
  }
  return plates;
}
export function instrument(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const model = forge();
  const dpr = Math.min(1.65, Math.max(1, window.innerWidth / 1100));
  canvas.width = Math.ceil(460 * dpr);
  canvas.height = Math.ceil(730 * dpr);
  const draw = (a: number) => {
    const yaw = -0.55 + 0.48 * a,
      pitch = 0.168 - 0.045 * sin(PI * a);
    const turn = ([x, y, z]: Point): Point => {
      const w = z * cos(yaw) - x * sin(yaw);
      return [
        x * cos(yaw) + z * sin(yaw),
        (y - 324) * cos(pitch) + w * sin(pitch),
        w * cos(pitch) - (y - 324) * sin(pitch),
      ];
    };
    const az = -0.99 + 1.96 * a;
    const map = model
      .map((f) => {
        const ps = f.verts.map(turn);
        return {
          ps,
          depth: ps.reduce((s, p) => s + p[2], 0) / ps.length,
          rough: f.rough,
        };
      })
      .sort((u, v) => u.depth - v.depth);
    ctx.setTransform(dpr, 0, 0, dpr, 230 * dpr, 330 * dpr);
    ctx.clearRect(-230, -330, 460, 730);
    // A soft contact ellipse keeps the plinth grounded without projecting
    // thousands of overlapping, subpixel polygons into one winding fill.
    ctx.save();
    ctx.translate(-44 * sin(az), 354);
    ctx.scale(1, 0.158);
    const pool = ctx.createRadialGradient(0, 0, 24, 0, 0, 184);
    pool.addColorStop(0, "rgba(12,5,2,.82)");
    pool.addColorStop(0.71, "rgba(12,5,2,.46)");
    pool.addColorStop(1, "rgba(12,5,2,0)");
    ctx.fillStyle = pool;
    ctx.fillRect(-185, -185, 370, 370);
    ctx.restore();
    for (const { ps, depth, rough } of map) {
      const [o, u, v] = ps;
      const cross = (i: number, j: number) =>
        (u[i] - o[i]) * (v[j] - o[j]) - (u[j] - o[j]) * (v[i] - o[i]);
      let x = cross(1, 2),
        y = cross(2, 0),
        z = cross(0, 1);
      const len = Math.hypot(x, y, z);
      if (!len || z < 0) continue;
      x /= len;
      y /= len;
      z /= len;
      const lit = max(0, x * sin(az) * 0.85 - y * 0.5 + z * cos(az) * 0.85);
      const streak = pow(
        max(0, cos(Math.atan2(x, z) * 4 - az * 2.6 + o[1] * 0.002)),
        12,
      );
      const spec = pow(
        max(
          0,
          x * sin(az * 0.53) * 0.96 - y * 0.28 + z * cos(az * 0.53) * 0.96,
        ),
        33,
      );
      const patina = (0.52 + 0.48 * max(0, 1 + y)) * (1 - lit);
      const shine =
        (0.068 + 0.54 * lit + 0.24 * (1 - z) + 0.87 * streak + spec * 1.28) *
        rough *
        (0.92 + depth * 0.0014);
      const k = shine * 248,
        edge = max(0, k - 184);
      ctx.fillStyle =
        "rgb(" +
        Math.round(k + 11) +
        "," +
        Math.round(k * 0.625 + edge * 0.39 + 10) +
        "," +
        Math.round(k * 0.243 + edge * 0.84 + 9 + patina * 6) +
        ")";
      ctx.strokeStyle = "rgba(239,183,92,.23)";
      ctx.lineWidth = 0.43;
      ctx.beginPath();
      for (const [X, Y, Z] of ps) {
        const scale = 1450 / (1450 - Z);
        ctx.lineTo(X * scale, Y * scale);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    canvas.parentElement?.classList.add("cast-live");
  };
  return draw;
}
