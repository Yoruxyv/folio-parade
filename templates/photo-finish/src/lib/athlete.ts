import { gait } from "./gait.ts";

// The original print supplies independent textured pieces of the body. Each
// segment turns about its own joint, keeping limb length stable in motion.
type Point = { x: number; y: number };
type Piece = { path: string; a: Point; b: Point };
function piece(
  x: number,
  y: number,
  u: number,
  v: number,
  path: string,
): Piece {
  return { a: { x, y }, b: { x: u, y: v }, path };
}
const pieces = {
  torso: piece(
    700,
    622,
    701,
    622,
    "M590 624 Q651 510 691 497 L697 366 Q712 231 813 217 L855 199 L750 167 L800 0 L1090 0 L1081 270 L941 254 L926 273 Q951 327 944 419 L925 461 L842 562 L820 577 L764 660 L679 702 L581 660 Z",
  ),
  thigh: piece(
    704,
    632,
    1111,
    621,
    "M665 694 Q617 604 704 582 L839 571 L1063 532 L1212 557 L1170 649 Q1146 697 1063 682 L824 761 Q663 724 665 694Z",
  ),
  calf: piece(
    1111,
    621,
    1114,
    941,
    "M1057 614 Q1116 568 1181 602 L1199 892 L1145 943 Q1110 990 1070 946 L1036 904 L1039 739 L1068 667 Z",
  ),
  shoe: piece(
    1114,
    944,
    1281,
    1021,
    "M1076 923 Q1116 891 1148 922 L1205 905 L1312 972 L1312 1070 L1056 1060 Z",
  ),
  upper: piece(
    810,
    250,
    541,
    241,
    "M497 163 L793 191 Q873 216 849 276 Q818 317 713 291 L570 309 Q503 278 507 214Z",
  ),
  lower: piece(
    541,
    241,
    402,
    411,
    "M491 210 Q549 193 566 243 Q571 261 552 287 L450 444 L396 586 L264 571 L342 356 Z",
  ),
  pelvis: piece(
    700,
    622,
    701,
    622,
    "M578 621 L620 549 L701 504 L775 515 L823 565 L756 576 L682 683 L657 719 L579 657 Z",
  ),
};
type Part = keyof typeof pieces;
// Cut the seven shared source pieces once. Drawing the cropped pieces directly
// keeps the texture detail and avoids clipping a full-size print for every limb.
type Cut = { tile: HTMLCanvasElement; x: number; y: number };
const cuts = new Map<Part, Cut>();
const crop: Record<Part, [number, number, number, number]> = {
  torso: [570, 0, 530, 710],
  thigh: [610, 519, 610, 250],
  calf: [1030, 560, 185, 438],
  shoe: [1049, 887, 263, 190],
  upper: [489, 156, 404, 172],
  lower: [252, 182, 330, 410],
  pelvis: [570, 494, 268, 241],
};
function cut(which: Part, image: CanvasImageSource) {
  const cached = cuts.get(which);
  if (cached) return cached;
  const [x, y, w, h] = crop[which];
  const tile = document.createElement("canvas");
  tile.width = w;
  tile.height = h;
  const c = tile.getContext("2d");
  if (!c) return null;
  c.translate(-x, -y);
  c.clip(new Path2D(pieces[which].path));
  c.drawImage(image, 0, 0, 1312, 1199);
  const result = { tile, x, y };
  cuts.set(which, result);
  return result;
}
const ink = "#261552";
export function drawAthlete(
  ctx: CanvasRenderingContext2D,
  image: CanvasImageSource,
  phase: number,
  drive = 0,
) {
  const g = gait(phase),
    hip = g.hip;
  // Lean through the trunk only. The stance solver owns the toes.
  g.angle += drive * 0.143;
  const twist = Math.sin(Math.PI * 2 * phase) * 21;
  function segment(which: Part, start: Point, end: Point) {
    const item = pieces[which],
      a = item.a,
      b = item.b;
    const angle =
      Math.atan2(end.y - start.y, end.x - start.x) -
      Math.atan2(b.y - a.y, b.x - a.x);
    const scale =
      Math.hypot(end.x - start.x, end.y - start.y) /
      Math.hypot(b.x - a.x, b.y - a.y);
    ctx.save();
    ctx.translate(start.x, start.y);
    ctx.rotate(angle);
    ctx.scale(scale, Math.min(1.09, Math.max(0.95, scale)));
    ctx.translate(-a.x, -a.y);
    const art = cut(which, image);
    if (art) ctx.drawImage(art.tile, art.x, art.y);
    ctx.restore();
  }
  function disk(pt: Point, size: number, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  function leg(l: typeof g.near) {
    disk(l.knee, 45, "#483371");
    segment("calf", l.knee, l.ankle);
    disk(l.ankle, 19, "#665489");
    segment("shoe", l.ankle, l.toe);
    segment("thigh", hip, l.knee);
  }
  function body(x: number, y: number) {
    return {
      x: hip.x + (x - 700) * Math.cos(g.angle) - (y - 622) * Math.sin(g.angle),
      y: hip.y + (x - 700) * Math.sin(g.angle) + (y - 622) * Math.cos(g.angle),
    };
  }
  function arm(l: typeof g.near, shoulder: Point) {
    const elbow = {
      x: shoulder.x + 249 * Math.sin(l.arm),
      y: shoulder.y + 249 * Math.cos(l.arm),
    };
    const wrist = {
      x: elbow.x + 204 * Math.sin(l.wrist),
      y: elbow.y + 204 * Math.cos(l.wrist),
    };
    disk(elbow, 24, ink);
    segment("upper", shoulder, elbow);
    segment("lower", elbow, wrist);
  }
  leg(g.far);
  arm(g.far, body(893 - twist, 278));
  disk(hip, 86, ink);
  disk(body(809, 325), 79, "#3d2664");
  segment("torso", hip, body(701, 622));
  leg(g.near);
  segment("pelvis", hip, body(701, 622));
  arm(g.near, body(796 + twist, 250));
}
