// A sagittal sprint cycle in illustration units. Positive joint angles drive forward.
// The skeleton has one stance interval per leg, followed by a free swing.
// Both legs use the same floor and pelvic lift, offset by half a cycle.
const rad = Math.PI / 180;
export const stride = 3000;
const thighLength = 380;
const shankLength = 355;
export const toeOff = 0.2;

type Key = number[];
type Pt = { x: number; y: number };
const advance = (p: Pt, length: number, theta: number): Pt => ({
  x: p.x + length * Math.sin(theta),
  y: p.y + length * Math.cos(theta),
});
const cycle = (p: number) => p - Math.floor(p);
function curve(keys: Key[], t: number) {
  const index = Math.max(
    1,
    keys.findIndex((k) => k[0] >= t),
  );
  const a = keys[index - 1],
    b = keys[index];
  const before = keys[index - 2] ?? a,
    after = keys[index + 1] ?? b;
  const dur = b[0] - a[0];
  const u = Math.max(0, Math.min(1, (t - a[0]) / dur)),
    v = 1 - u;
  return a.slice(1).map((p, i) => {
    const j = i + 1,
      q = b[j];
    const da = (q - before[j]) / (b[0] - before[0]);
    const db = (after[j] - p) / (after[0] - a[0]);
    return (
      p * v * v * (1 + 2 * u) +
      q * u * u * (1 + 2 * v) +
      dur * u * v * (v * da - u * db)
    );
  });
}
const elevation = (p: number) => 791 - 37 * Math.cos((p - 0.092) * Math.PI * 4);
const footKeys = [
  [0, 7],
  [0.05, 0],
  [0.11, 11],
  [0.15, 37],
  [toeOff, 65],
];
function stance(p: number) {
  const angle = curve(footKeys, p)[0] * rad;
  const reach = 167 * Math.cos(angle) - 77 * Math.sin(angle);
  const rise = 167 * Math.sin(angle) + 77 * Math.cos(angle);
  const dx = 253 - stride * p - reach,
    dy = elevation(p) - rise;
  const R = Math.sqrt(dx * dx + dy * dy);
  const a = Math.acos(
    Math.min(
      1,
      (thighLength ** 2 + R ** 2 - shankLength ** 2) / (2 * thighLength * R),
    ),
  );
  const b = Math.acos(
    Math.min(
      1,
      (shankLength ** 2 + R ** 2 - thighLength ** 2) / (2 * shankLength * R),
    ),
  );
  const direction = Math.atan2(dx, dy);
  return [(direction + a) / rad, (direction - b) / rad, angle / rad];
}
const swingKeys = [
  [toeOff, ...stance(toeOff)],
  [0.24, -33, -57, 83],
  [0.32, -20, -103, 111],
  [0.425, 16, -121, 103],
  [0.52, 50, -99, 71],
  [0.61, 75, -65, 34],
  [0.7, 90, -25, 8],
  [0.755, 90, -6, 2],
  [0.83, 76, 14, -3],
  [0.9, 54, 16, -6],
  [0.97, 33, -2, 3],
  [1, ...stance(0)],
];
// Independent elbow flexion lets the hands turn before the shoulder does.
const armKeys = [
  [-0.12, -64, 12],
  [0, -12, 77],
  [0.09, 21, 128],
  [0.195, 43, 151],
  [0.26, 46, 146],
  [0.35, 31, 122],
  [0.5, -12, 70],
  [0.64, -67, 3],
  [0.735, -88, -31],
  [0.8, -85, -27],
  [0.88, -64, 12],
  [1, -12, 77],
  [1.09, 21, 128],
];
export function gait(time: number) {
  const t = cycle(time);
  const lift = elevation(t),
    hip = { x: 0, y: -lift };
  function limb(p: number) {
    const [thigh, shin, foot] = (
      p <= toeOff ? stance(p) : curve(swingKeys, p)
    ).map((v) => v * rad);
    const knee = advance(hip, thighLength, thigh);
    const ankle = advance(knee, shankLength, shin);
    const toe = {
      x: ankle.x + 167 * Math.cos(foot) - 77 * Math.sin(foot),
      y: ankle.y + 167 * Math.sin(foot) + 77 * Math.cos(foot),
    };
    const [arm, wrist] = curve(armKeys, p).map((v) => v * rad);
    return { knee, ankle, toe, foot, arm, wrist, contact: p <= toeOff };
  }
  const near = limb(t),
    far = limb(cycle(t + 0.5));
  const angle =
    (-6 + 1.7 * Math.cos(4 * Math.PI * t) + 1.5 * Math.sin(2 * Math.PI * t)) *
    rad;
  return { near, far, hip, angle };
}
