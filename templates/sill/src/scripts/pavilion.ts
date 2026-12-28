// A single independent study for the studio, separate from the project plates.
// Pneumatic lift is only a viewing aid. Coordinates are in model units.
type Point = [x: number, y: number, z: number];
type Finish = [top: string, side: string, front: string];

export function pavilion(reduce: MediaQueryList) {
  const holder = document.querySelector<HTMLDialogElement>("#pavilion");
  if (!holder) return;
  const atelier = holder.closest<HTMLElement>(".atelier"),
    canvas = holder.querySelector("canvas"),
    angle = holder.querySelector("input"),
    lift = holder.querySelector<HTMLButtonElement>(".lift"),
    layers = holder.querySelector(".layers");
  if (!atelier || !canvas || !angle || !lift || !layers) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  atelier.hidden = false;
  let tilt = 34,
    target = 0,
    split = 0,
    velocity = 0,
    drawId = 0,
    prev = 0;
  const { cos, sin, min, PI } = Math;
  const dots: [...Point, color: string, radius: number][] = [];
  let seed = 41;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Branch clusters are a stable cloud in model space, never screen noise.
  const crowns: [...Point, radius: number][] = [
    [0.27, 0.17, 1.69, 0.45],
    [-0.14, -0.15, 1.32, 0.52],
    [0.03, -0.28, 1.81, 0.34],
    [-0.28, 0.26, 1.56, 0.36],
    [-0.21, 0.1, 2.05, 0.39],
  ];
  for (const [x, y, z, r] of crowns)
    for (let i = 0; i < 175; i++) {
      const a = rand() * PI * 2,
        b = rand() * 2 - 1,
        c = Math.sqrt(1 - b * b) * r * rand() ** 0.35;
      dots.push([
        x + c * cos(a),
        y + c * sin(a),
        z + b * r * 0.61,
        ["#9d431f", "#d9672b", "#c74b1e", "#e57f3e", "#8a3414", "#e29a55"][Math.floor(rand() * 6)],
        0.012 + 0.026 * rand(),
      ]);
    }
  dots.sort((a, b) => a[2] - b[2]);
  const draw = () => {
    const W = canvas.width,
      H = canvas.height,
      k = min(W / 8.9, H / (5.65 + split * 1.08));
    const t = 0.24 + tilt * 0.0106,
      ct = cos(t),
      st = sin(t),
      v = 0.425 + split * 0.065;
    const X = (x: number, y: number) => x * ct - y * st,
      Y = (x: number, y: number, z: number) => (x * st + y * ct) * v - z * 0.89;
    ctx.resetTransform();
    ctx.clearRect(0, 0, W, H);
    ctx.translate(W / 2, H * 0.5 + (1.01 + split * 0.46) * k);
    ctx.scale(k, k);
    const plane = (points: Point[], fill: string, stroke = "#3b27192b", weight = 0.008) => {
      ctx.beginPath();
      for (const [x, y, z] of points) ctx.lineTo(X(x, y), Y(x, y, z));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke();
    };
    const top = (x: number, y: number, z: number, w: number, h: number, fill: string) =>
      plane(
        [
          [x, y, z],
          [x + w, y, z],
          [x + w, y + h, z],
          [x, y + h, z],
        ],
        fill,
      );
    const segment = (
      x: number, y: number, z: number,
      u: number, v: number, w: number,
      color: string, r = 0.012,
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = r;
      ctx.beginPath();
      ctx.moveTo(X(x, y), Y(x, y, z));
      ctx.lineTo(X(u, v), Y(u, v, w));
      ctx.stroke();
    };
    function box(x: number, y: number, z: number, w: number, h: number, d: number, p: Finish) {
      const a = x + w,
        b = y + h,
        c = z + d;
      plane(
        [
          [a, y, z],
          [a, b, z],
          [a, b, c],
          [a, y, c],
        ],
        p[1],
      );
      plane(
        [
          [x, b, z],
          [a, b, z],
          [a, b, c],
          [x, b, c],
        ],
        p[2],
      );
      top(x, y, c, w, h, p[0]);
    }
    const plaster: Finish = ["#fbf6e6", "#a19781", "#d8c9ae"],
      cedar: Finish = ["#ecc795", "#825332", "#bc8251"],
      iron: Finish = ["#756b57", "#433c30", "#574831"],
      glass: Finish = ["#c2d7d7", "#5685886b", "#77959540"];
    const shadow = ctx.createRadialGradient(0.3, 0.1, 0.05, 0.3, 0.1, 4.26);
    shadow.addColorStop(0, "#4630145e");
    shadow.addColorStop(0.69, "#835c2d32");
    shadow.addColorStop(1, "#87622e00");
    ctx.save();
    ctx.scale(1, 0.52);
    ctx.fillStyle = shadow;
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
    for (let i = -4; i <= 4; i++) {
      segment(-3.65, i * 0.54, -0.13, 3.65, i * 0.54, -0.13, "#73573936", 0.006);
      segment(i * 0.73, -2.72, -0.13, i * 0.73, 2.72, -0.13, "#73573936", 0.006);
    }
    box(-2.9, -1.93, -0.18, 5.8, 3.86, 0.18, ["#e5d9bf", "#b89c79", "#cbb18b"]);
    for (let i = 1; i < 5; i++)
      segment(-2.9, 1.932, -0.03 * i, 2.9, 1.932, -0.03 * i, "#70471d48", 0.006);
    top(-2.26, -1.5, 0.012, 4.92, 2.84, "#8c693b42");
    box(-2.52, -1.56, 0, 4.78, 2.62, 0.24, plaster);
    top(-2.4, -1.46, 0.244, 4.55, 2.36, "#c3a783");
    for (let i = 0; i < 22; i++)
      segment(-2.4 + i * 0.211, -1.44, 0.252, -2.4 + i * 0.211, 0.93, 0.252, "#53382455", 0.006);
    for (let j = 0; j < 4; j++) box(-0.38, 1.02 + j * 0.197, 0, 1.84, 0.21, 0.239 - j * 0.06, plaster);
    box(-2.35, -1.41, 0.24, 4.46, 0.12, 1.34, plaster);
    box(-2.35, -1.29, 0.24, 0.13, 1.9, 1.34, plaster);
    box(-2.18, -1.19, 0.25, 0.79, 1.7, 1.33, cedar);
    for (let j = 0; j < 12; j++) box(-2.17 + j * 0.062, 0.5, 0.25, 0.032, 0.04, 1.33, iron);
    box(-1.18, -1.19, 0.25, 2.02, 0.47, 0.36, cedar);
    box(-1.21, -1.21, 0.61, 2.1, 0.54, 0.052, plaster);
    box(-0.58, -0.39, 0.25, 0.95, 0.45, 0.31, cedar);
    box(-0.61, -0.42, 0.56, 1.01, 0.51, 0.06, plaster);
    for (let j = 0; j < 3; j++) box(-0.58 + j * 0.365, 0.18, 0.25, 0.2, 0.2, 0.23, iron);
    box(-1.36, 0.54, 0.25, 3.48, 0.022, 1.28, glass);
    box(2.12, -1.31, 0.25, 0.016, 1.88, 1.28, glass);
    for (let j = 0; j <= 5; j++) {
      const x = -1.36 + j * 0.691;
      box(x, 0.52, 0.24, 0.038, 0.065, 1.34, iron);
    }
    for (let j = 0; j < 3; j++) box(2.1, -1.3 + j * 0.595, 0.24, 0.06, 0.042, 1.34, cedar);
    box(-2.37, 0.47, 1.48, 4.55, 0.12, 0.12, iron);
    for (let j = 0; j < 12; j++) box(1.42 + j * 0.059, 0.63, 0.24, 0.024, 0.16, 1.36, cedar);
    // Light bands cast by the pergola and a translucent roof shadow.
    top(-2.34, 0.68, 0.261, 4.51, 0.28, "rgba(43,31,23," + (0.34 - 0.21 * split) + ")");
    for (let j = 0; j < 16; j++)
      segment(-1.22 + j * 0.16, 0.69, 0.27, -1.07 + j * 0.16, 1.02, 0.27, "#fbecba91", 0.029);
    // A reflected strip of sky follows the viewer along the glazing.
    for (let j = 0; j < 5; j++) {
      const x = -1.3 + j * 0.691 + tilt * 0.002;
      plane(
        [
          [x, 0.57, 0.39],
          [x + 0.16, 0.57, 0.39],
          [x + 0.36, 0.57, 1.41],
          [x + 0.23, 0.57, 1.41],
        ],
        "#fffff42e",
        "transparent",
      );
    }
    const roof = 1.6 + split * 1.19,
      rafters = 1.6 + split * 0.68;
    if (split > 0.02) {
      ctx.setLineDash([0.06, 0.05]);
      for (const x of [-2.33, 2.15])
        for (const y of [-1.34, 0.69]) segment(x, y, 1.62, x, y, roof, "#a04a31", 0.009);
      ctx.setLineDash([]);
    }
    for (let j = 0; j < 19; j++) box(-2.43 + j * 0.255, -1.49, rafters, 0.065, 2.54, 0.115, cedar);
    box(-2.63, -1.6, roof + 0.118, 5.16, 2.79, 0.125, plaster);
    // A stepped light well, fascia and a small bank of roof fins.
    top(-1.91, -1.24, roof + 0.246, 2.38, 1.24, "#af9d83");
    box(-1.94, -1.23, roof + 0.246, 2.37, 1.16, 0.08, iron);
    top(-1.9, -1.18, roof + 0.329, 2.29, 1.055, "#829490");
    for (let i = 0; i < 13; i++) box(-1.92 + i * 0.19, -1.215, roof + 0.337, 0.04, 1.15, 0.045, cedar);
    for (let j = 0; j < 4; j++)
      segment(
        0.65 + j * 0.44,
        -1.56,
        roof + 0.25,
        0.65 + j * 0.44,
        1.17,
        roof + 0.25,
        "#9a8a6b65",
        0.006,
      );
    // Wire tree on the near corner of the plinth.
    const tx = -2.14,
      ty = 1.27;
    segment(tx, ty, 0.0, tx + 0.08, ty, 0.87, "#684328", 0.057);
    for (const [a, b, c] of crowns) segment(tx + 0.08, ty, 0.73, tx + a, ty + b, c, "#5a402c", 0.023);
    for (const [a, b, c, color, r] of dots) {
      ctx.fillStyle = color;
      ctx.fillRect(X(tx + a, ty + b), Y(tx + a, ty + b, c), r * 1.8, r);
    }
  };
  const tick = (now: number) => {
    drawId = 0;
    if (!holder.open || document.hidden) return;
    const dt = prev ? min(35, now - prev) : 17;
    prev = now;
    const requestedTilt = angle.valueAsNumber;
    tilt += (requestedTilt - tilt) * (1 - Math.exp(-dt / 85));
    velocity = (velocity + (target - split) * 0.000175 * dt) * Math.exp(-dt / 63);
    split += velocity * dt;
    if (
      reduce.matches ||
      (Math.abs(tilt - requestedTilt) < 0.04 &&
        Math.abs(target - split) < 0.001 &&
        Math.abs(velocity) < 0.0001)
    ) {
      tilt = requestedTilt;
      split = target;
      velocity = 0;
    } else schedule();
    draw();
  };
  function schedule() {
    if (!drawId) drawId = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => {
    if (!holder.open || !canvas.clientWidth) return;
    const d = min(devicePixelRatio * 1.45, 2, 1600 / canvas.clientWidth);
    canvas.width = Math.round(canvas.clientWidth * d);
    canvas.height = Math.round(canvas.clientHeight * d);
    draw();
  }).observe(canvas);
  holder.addEventListener("close", () => {
    cancelAnimationFrame(drawId);
    drawId = prev = 0;
  });
  document.addEventListener("visibilitychange", () => {
    if (holder.open && !document.hidden) schedule();
  });
  holder.addEventListener("toggle", () => {
    if (holder.open) schedule();
  });
  lift.onclick = () => {
    target = 1 - target;
    layers.textContent = target ? "Roof · Rafters · Room" : "Assembled";
    lift.textContent = target ? "Set roof ↓" : "Lift roof ↑";
    lift.setAttribute("aria-pressed", String(!!target));
    schedule();
  };
  angle.oninput = schedule;
  let origin: number, start: number;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    origin = e.clientX;
    start = tilt;
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      angle.value = String(start + ((e.clientX - origin) * 150) / canvas.clientWidth);
      schedule();
    }
  };
}
