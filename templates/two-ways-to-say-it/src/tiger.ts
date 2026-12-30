// Hinged paper theatre. Coordinates refer to the 1536 by 1024 source painting.
// The foreleg operates a brass plunger on the left of the rotating sign.
import { ease } from "./timing.ts";

type Surface = CanvasRenderingContext2D;
type Box = [number, number, number, number];
type Paint = (c: Surface) => void;

function pivot(c: Surface, x: number, y: number, angle: number) {
  c.translate(x, y);
  c.rotate(angle);
  c.translate(-x, -y);
}

function piece(
  image: HTMLImageElement,
  [x, y, w, h]: Box,
  clip: string,
  holes: string[] = [],
  seam = 12,
): Paint {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const c = el.getContext("2d");
  if (!c) throw Error("Paint is unavailable");
  c.translate(-x, -y);
  c.lineWidth = seam;
  c.lineJoin = "round";
  const shape = new Path2D(clip);
  c.fill(shape);
  if (seam) c.stroke(shape);
  c.globalCompositeOperation = "destination-out";
  for (const hole of holes) c.fill(new Path2D(hole));
  c.globalCompositeOperation = "source-in";
  c.drawImage(image, 0, 0);
  return (target) => target.drawImage(el, x, y);
}

function plunger(c: Surface, reach: number) {
  const cx = 74 + reach * 76,
    cy = 672 + reach * 144;
  c.save();
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-36, 980);
  c.lineTo(cx, cy);
  for (const [width, color] of [
    [33, "#261917"],
    [26, "#a44d17"],
    [16, "#f7b53a"],
    [5, "#fff1ab"],
  ] as const) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function knob(x: number, y: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  for (const [x, y, r] of [
    [-36, 980, 46],
    [cx, cy, 58],
  ]) {
    knob(x, y, r, "#281f16");
    knob(x, y, r - 5, "#ffd35d");
    knob(x + 1, y, r - 10, "#6e210e");
    knob(x - 1, y - 6, r - 15, "#d63b21");
    knob(x - 12, y - 15, r / 5, "#fff2c6");
  }
  c.restore();
}

function expression(c: Surface, close: number, glint: number) {
  if (close > 0.01) {
    c.save();
    c.clip(new Path2D("M221 268 Q235 228 282 242 Q264 269 221 268Z"));
    c.fillStyle = "#e58429";
    c.strokeStyle = "#261b1b";
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(211, 207);
    c.lineTo(211, 254 + close * 10);
    c.quadraticCurveTo(250, 211 + close * 63, 293, 244 + close * 2);
    c.lineTo(299, 208);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
  if (glint > 0.01) {
    c.save();
    c.translate(249, 246);
    c.rotate(glint * 0.3);
    c.scale(glint, glint);
    c.fillStyle = "#ffef8e";
    c.fill(new Path2D("M0 -41 Q3 -4 34 0 Q2 4 0 38 Q-3 4 -36 0 Q-3 -3 0 -41"));
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(0, 0, 8, 0, 2 * Math.PI);
    c.fill();
    c.restore();
  }
}

function rig(image: HTMLImageElement) {
  const petals =
    "M65 693 L241 666 L320 674 L365 710 L433 686 L486 630 L570 633 L686 674 L807 667 L919 653 L995 709 L1159 768 L1230 820 L1295 896 L1392 917 V1024 H65Z";
  const jaw =
    "M0 90 H493 L443 208 Q421 236 459 289 L473 356 L422 431 L370 437 L325 413 L287 435 L263 476 L0 482Z";
  const arm =
    "M0 492 L221 483 Q287 480 329 411 L385 477 L405 521 L326 648 L247 639 L159 622 L112 687 H0Z";
  const ear = "M358 188 L412 139 L477 144 L447 216 L414 239 L386 230Z";
  const wrist = "M0 491 H188 L167 604 L124 647 L107 672 H0Z";
  const tail = [
    "M1072 312 L1272 347 L1303 461 L1214 432 L1168 372Z",
    "M1267 298 L1334 272 L1440 405 L1303 454Z",
    "M1333 270 L1381 198 L1536 257 L1450 420Z",
    "M1380 198 L1352 131 L1483 52 L1536 196 L1536 264Z",
    "M1350 133 L1284 110 L1299 0 L1446 0 L1496 49Z",
    "M1284 112 L1229 153 L1149 5 L1303 0Z",
    "M1229 155 L1162 1 L1069 58 L1095 214 L1220 198Z",
  ];
  // One articulated chain, from the root of the tail through the pale tip.
  const joints = [
    [1151, 372],
    [1288, 386],
    [1395, 343],
    [1460, 224],
    [1422, 101],
    [1293, 48],
    [1194, 89],
  ];
  const bounds: Box[] = [
    [1090, 315, 221, 124],
    [1254, 283, 190, 150],
    [1318, 190, 218, 199],
    [1348, 42, 188, 237],
    [1272, 0, 219, 155],
    [1133, 0, 183, 165],
    [1066, 0, 178, 221],
  ];
  const pieces = tail.map((d, i) =>
    piece(image, bounds[i], d, [], i ? 23 : 12),
  );
  const flowers = piece(image, [50, 625, 1355, 399], petals, [], 3);
  const torso = piece(image, [224, 118, 1312, 789], "M215 103H1536V916H215Z", [
    petals,
    arm,
    jaw,
    ...tail,
  ]);
  const shoulder = piece(image, [0, 394, 416, 291], arm, [wrist], 6);
  const paw = piece(image, [0, 478, 204, 210], wrist, [], 22);
  const head = piece(image, [0, 91, 492, 403], jaw, [ear], 8);
  const earTip = piece(image, [344, 128, 139, 121], ear, [], 14);

  return (c: Surface, t: number, direction: number, small: boolean) => {
    // t is in seconds. Anticipate, push, release, then settle.
    const pulse = (start: number, peak: number, end: number) =>
      ease((t - start) / (peak - start)) *
      (1 - ease((t - peak) / (end - peak)));
    const press = small
      ? 0
      : -0.13 * pulse(0, 0.15, 0.31) +
        pulse(0.16, 0.42, 0.9) -
        0.045 * pulse(0.78, 0.9, 1.24);
    const breath = small
      ? 0.25 * pulse(0, 0.28, 0.72)
      : pulse(0, 0.27, 0.62) - pulse(0.43, 0.77, 1.86);
    const lift = small
      ? 0.13 * pulse(0, 0.21, 0.62)
      : pulse(0, 0.17, 0.38) -
        0.8 * pulse(0.32, 0.53, 0.9) +
        0.3 * pulse(0.72, 1.08, 2.05);
    const earTurn =
      pulse(0.04, 0.15, 0.26) -
      0.24 * pulse(0.25, 0.33, 0.49) +
      (small ? 0 : 0.67 * pulse(1.16, 1.39, 1.66));
    const eye =
      pulse(0.13, 0.203, 0.287) + (small ? 0 : pulse(0.93, 1.03, 1.155));
    const light = small ? pulse(0.19, 0.34, 0.56) : pulse(1.28, 1.52, 1.75);
    plunger(c, press);
    c.save();
    c.translate(1050, 474);
    c.scale(1 + breath * 0.006, 1 + breath * 0.016);
    c.translate(-1050, -474 + press * 17 - lift * 7);
    c.save();
    pieces.forEach((paint, i) => {
      const phase = small
        ? pulse(0.06 * i, 0.12 + 0.06 * i, 0.42 + 0.06 * i)
        : pulse(0.07 * i, 0.35 + 0.07 * i, 1.16 + 0.07 * i) -
          0.57 * pulse(0.78 + 0.063 * i, 1.18 + 0.063 * i, 1.68 + 0.063 * i);
      pivot(
        c,
        joints[i][0],
        joints[i][1],
        phase * (small ? 0.021 : 0.074) * direction * (i < 3 ? 1 : -1),
      );
      paint(c);
    });
    c.restore();
    c.save();
    pivot(c, 351, 508, -0.43 * press);
    // The shoulder lies under the cheek and meets a separately hinged paw.
    c.fillStyle = "#201d20";
    c.beginPath();
    c.ellipse(334, 526, 58, 66, -0.28, 0, 2 * Math.PI);
    c.fill();
    shoulder(c);
    pivot(
      c,
      170,
      569,
      -0.2 * press + (small ? 0 : 0.067 * pulse(0.44, 0.59, 0.91)),
    );
    paw(c);
    c.restore();
    torso(c);
    c.save();
    pivot(c, 393, 342, lift * 0.072 - press * 0.043);
    c.save();
    pivot(c, 395, 217, 0.24 * earTurn);
    earTip(c);
    c.restore();
    head(c);
    expression(c, eye, light);
    c.restore();
    c.restore();
    flowers(c);
  };
}

export function theatre() {
  const image = document.querySelector<HTMLImageElement>("#painting");
  const el = document.querySelector<HTMLCanvasElement>("#tiger");
  if (!image || !el) return;
  let act: ReturnType<typeof rig> | undefined;
  let surface: Surface | null = null;
  const prepare = () => {
    if (!image.naturalWidth || !el.offsetWidth) return;
    try {
      const c = el.getContext("2d");
      if (!c) return;
      const w = Math.round(
        Math.min(
          1680,
          el.getBoundingClientRect().width *
            Math.min(2, Math.max(1, devicePixelRatio)),
        ),
      );
      if (el.width !== w) {
        el.width = w;
        el.height = Math.round((w * 1100) / 1676);
      }
      return c;
    } catch {
      return;
    }
  };
  function draw(time: number, direction = 1, small = false) {
    const c = surface;
    if (!c) return;
    c.setTransform(
      el!.width / 1676,
      0,
      0,
      el!.height / 1100,
      (70 * el!.width) / 1676,
      (76 * el!.height) / 1100,
    );
    c.clearRect(-70, -76, 1676, 1100);
    if (time <= 0) {
      plunger(c, 0);
      c.drawImage(image!, 0, 0);
    } else {
      if (!act) act = rig(image!);
      act(c, time, direction, small);
    }
    image!.style.visibility = "hidden";
    el!.style.visibility = "visible";
  }
  const still = () => {
    surface = prepare() ?? null;
    draw(0);
  };
  if (image.complete) still();
  else image.addEventListener("load", still, { once: true });
  // Observe the fixed aspect-ratio frame. A backing-store resize changes the
  // canvas intrinsic height and must not feed back into the observed box.
  let pending = 0;
  const resize = () => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(still);
  };
  if (typeof ResizeObserver !== "undefined" && el.parentElement) {
    const observer = new ResizeObserver(resize);
    observer.observe(el.parentElement);
  } else {
    window.addEventListener("resize", resize);
  }
  return draw;
}
