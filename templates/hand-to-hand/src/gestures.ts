// The drawing's local registration points are the seal center at the
// pinching hand and its resting point in the open palm. The wrists swing
// independently of the arms. Digits rotate at two nested joints.
type Pose = [number, number, number, number];
type Knot = [number, Pose, Pose, Pose];
const choreography: Knot[] = [
  // Time, pinching hand, receiving hand, seal. The fourth value controls
  // opening angle for the left hand, curl for the right and flex for paper.
  [0, [0, 0, 0, 0.18], [110, 4, 0, 0], [993, 357, -13, 0]],
  [0.11, [-46, -18, -2, 0.18], [43, 15, -1, -0.2], [947, 339, -22, 0.13]],
  [0.31, [104, -4, 3, 0.16], [-68, -22, 3, -0.5], [1097, 353, -6, 0.34]],
  [0.46, [206, 27, 6, 0.14], [-125, -44, 4, 0.46], [1199, 384, 4, 0.13]],
  [0.51, [207, 30, 6, 0.45], [-118, -41, 2, 0.8], [1206, 387, 7, 0.4]],
  [0.59, [148, -3, -2, 1], [-69, -43, -2, 1], [1255, 385, 14, 0.48]],
  [0.71, [-3, -32, -4, 0.88], [11, 5, -3, 0.92], [1335, 433, 18, 0.2]],
  [0.77, [-51, -21, -3, 0.66], [7, 1, 0, 0.8], [1331, 429, 14, 0.04]],
  [0.805, [-59, -13, -1, 0.56], [3, 22, -1, 0.7], [1327, 450, 13, 0.12]],
  [0.88, [-61, -8, -1, 0.48], [-2, -4, 1, 0.84], [1322, 424, 11, 0]],
  [1, [-58, -7, 0, 0.42], [0, 0, 0, 0.8], [1324, 428, 12, 0]],
];
export const passDuration = 1820;

type Segment = 1 | 2 | 3;
export function sample(phase: number, part: Segment) {
  const t = Math.max(0, Math.min(phase, 1));
  const i = Math.max(
    1,
    choreography.findIndex((stop) => stop[0] >= t),
  );
  const a = choreography[Math.max(0, i - 2)][part];
  const [u] = choreography[i - 1],
    b = choreography[i - 1][part];
  const [v] = choreography[i],
    c = choreography[i][part];
  const d = choreography[Math.min(choreography.length - 1, i + 1)][part];
  const s = (t - u) / (v - u);
  return b.map((value, j) => {
    const from = i === 1 ? 0 : (c[j] - a[j]) * 0.43;
    const to = i === choreography.length - 1 ? 0 : (d[j] - value) * 0.43;
    return (
      value +
      s * from +
      s *
        s *
        (3 * (c[j] - value) -
          2 * from -
          to +
          s * (2 * (value - c[j]) + from + to))
    );
  }) as Pose;
}

export function pose(phase: number) {
  return {
    sender: sample(phase, 1),
    recipient: sample(phase, 2),
    seal: sample(phase, 3),
  };
}
