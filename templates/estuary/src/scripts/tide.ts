// A still, fictional tidal creek. Draw each stand at its own waterline so
// reflections meet the roots, including where the far bank shows through.
export function illustrate(plate: HTMLElement) {
  const scene = plate.querySelector("canvas")?.getContext("2d");
  const layer = document.createElement("canvas");
  layer.width = 1200;
  layer.height = 540;
  const ink = layer.getContext("2d");
  if (!scene || !ink) return;
  ink.scale(2, 2);
  scene.scale(2, 2);
  let seed = 813;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const oval = (x: number, y: number, w: number, h: number, angle: number, color: string) => {
    ink.fillStyle = color;
    ink.beginPath();
    ink.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    ink.fill();
  };
  const shape = (d: string, color: string) => {
    ink.fillStyle = color;
    ink.fill(new Path2D(d));
  };
  const horizon = 149;
  const reflect = (line: number) => {
    scene.drawImage(layer, 0, 0, 600, 270);
    scene.globalAlpha = line === horizon ? 0.46 : 0.64;
    for (let y = 0; y < 270 - line; y++) {
      const chop = Math.sin(y * 0.67) + Math.cos(y * 1.6) + rnd() - 0.5;
      const shift = chop * (0.6 + y * 0.045);
      scene.drawImage(layer, 0, (line - y - 1) * 2, 1200, 2, shift - 1, line + y, 602, 1.15);
    }
    scene.globalAlpha = 1;
    ink.clearRect(0, 0, 600, 270);
  };

  const water = scene.createLinearGradient(0, horizon, 0, 270);
  water.addColorStop(0, "#83ac8d");
  water.addColorStop(1, "#063337");
  scene.fillStyle = water;
  scene.fillRect(0, horizon, 600, 270 - horizon);
  const sky = ink.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#8eb5a8");
  sky.addColorStop(0.72, "#f6df9e");
  sky.addColorStop(1, "#efa068");
  ink.fillStyle = sky;
  ink.fillRect(0, 0, 600, horizon);
  oval(367, 103, 30, 30, 0, "#fff9d1");
  for (let i = 0; i < 70; i++) oval(rnd() * 600, rnd() * 122, rnd() * 48, 0.42, 0, "#fff5d549");
  for (const [i, color] of ["#cbad68", "#86985b", "#467658"].entries()) {
    for (let x = 0; x < 610; x += 2) {
      const bank = Math.min(1, Math.abs(x - 350) / 165);
      const y = 122 + i * 10 - bank * 16 + Math.sin(x / 24 + i) * 5 + rnd() * 4;
      oval(x, y, 5, 5, 0, color);
      ink.fillRect(x, y, 5, Math.max(0, horizon - y));
      for (let f = 0; f < 4; f++) oval(x + rnd() * 6, y - rnd() * 8, 1, 1.7, -1, color);
    }
  }
  reflect(horizon);

  for (let i = 0; i < 40; i++) {
    const t = rnd();
    oval(
      367 + (rnd() - 0.5) * (11 + t * 36),
      165 + t * 105,
      1 + rnd() * t * 15,
      0.3 + t * 0.55,
      0,
      "#ffe5a97a",
    );
  }
  for (let i = 0; i < 290; i++) {
    const x = rnd() * 600;
    const t = rnd();
    const sunny = Math.abs(x - 367) < 15 + t * 34;
    oval(
      x,
      horizon + t * t * 120,
      2 + rnd() * (4 + 10 * t),
      0.3 + t * 0.5,
      0,
      sunny ? "#fff6bdcb" : "#e4f4ca3d",
    );
  }
  scene.drawImage(layer, 0, 0, 600, 270);
  ink.clearRect(0, 0, 600, 270);

  // Arching props fan out from several heights on the bole. Leave gaps
  // between them for the light from the channel and fork nearer the mud.
  const stand = (x: number, line: number, scale: number, distant: boolean) => {
    ink.save();
    ink.translate(x, line);
    ink.scale(scale, Math.abs(scale));
    const bark = distant ? "#2a5341" : "#0a342f";
    const rim = distant ? "#92a459" : "#7f9c56";
    shape(
      "M-6 -122Q-65 -86 -99 -132Q-65 -95 -6 -132M58 -121Q116 -113 120 -130Q108 -106 55 -117Z",
      bark,
    );
    if (scale > 0) {
      shape(
        "M-11 -50Q-10 -96 -23 -125L-69 -171Q-35 -146 -24 -145L-32 -211Q-13 -143 -6 -132L31 -223Q22 -165 4 -122L-2 -101Q24 -120 77 -128Q35 -115 8 -94L1 -50Z",
        bark,
      );
      shape(
        "M-6 -81Q-8 -138 -20 -165L-7 -128L18 -177Q-6 -129 -6 -81M1 -96Q24 -118 65 -125L30 -114Z",
        rim,
      );
      shape(
        "M-8 -75Q-18 -58 -45 -48Q-83 -32 -93 0H-87Q-73 -27 -56 -31Q-64 -20 -65 0H-60Q-55 -35 -36 -39Q-32 -27 -42 0H-36Q-27 -29 -18 -40L-8 -48Z",
        bark,
      );
      shape(
        "M-13 -83C-6 -59 34 -74 55 -49Q71 -28 76 0H70Q65 -30 49 -42Q50 -15 59 0H54Q42 -20 41 -47L4 -53Q21 -37 13 0H5Q13 -29 -8 -45Z",
        bark,
      );
      shape(
        "M-12 -60Q-8 -44 -20 -29Q-41 -13 -51 0H-45L-23 -18L-25 0H-19L-14 -21Q-7 -27 -6 -40Q-5 -26 -2 0H4L1 -38Q24 -24 32 0H41Q36 -21 10 -43L0 -63Z",
        bark,
      );
      shape(
        "M-5 -71Q6 -63 22 -62C53 -58 68 -41 74 -6Q62 -55 24 -58Q4 -59 -5 -71M0 -53C11 -36 34 -31 39 -2Q34 -22 16 -33ZM-13 -55Q-43 -33 -61 -37Q-42 -37 -13 -58Z",
        rim,
      );
      shape(
        "M29 -111Q79 -102 88 -54Q92 -32 89 0H85Q89 -23 74 -38L67 -44Q78 -39 85 -31Q80 -94 27 -108Z",
        bark,
      );
      shape(
        "M-3 -42Q42 -55 72 -17L100 0H95L81 -7L81 0H79Q77 -11 65 -20Q55 -29 46 -31L29 0H27Q31 -13 38 -33L13 -39Z",
        bark,
      );
      shape("M63 -46Q79 -27 89 -16L92 0H90Q89 -23 67 -30Z", bark);
      shape(
        "M-10 -82C-10 -51 -38 -34 -65 -19C-76 -12 -81 -5 -84 0H-87Q-83 -15 -61 -25Q-32 -41 -21 -67Z",
        bark,
      );
      shape(
        "M-10 -70L-14 -43L-28 -22L-21 -27L-14 -33ZM9 -35Q31 -28 33 -5Q28 -24 9 -35M1 -37L-1 -19L-3 -26Z",
        "#668c4f",
      );
    } else {
      shape(
        "M-25 -180C-5 -122 -21 -107 4 -69C15 -47 -12 -39 -14 -27Q-23 -11 -20 0H-24Q-32 -18 -15 -39Q-45 -28 -54 0H-60Q-53 -40 -15 -57L-15 -76Q-34 -116 -36 -145L-62 -159L-37 -152Z",
        bark,
      );
      shape(
        "M-14 -43Q5 -93 35 -121L58 -198L51 -137Q68 -126 116 -119Q54 -118 42 -122L23 -89Q40 -84 68 -128Q58 -86 18 -80L10 -57Z",
        bark,
      );
      shape(
        "M-8 -49C9 -80 51 -65 82 -22L96 0H88L68 -22Q67 -10 71 0H66Q58 -20 55 -33L28 -49Q49 -18 46 0H40Q34 -29 4 -44L9 -14L4 0H-3Q6 -11 -12 -32L-15 0H-18L-18 -39Z",
        bark,
      );
      shape(
        "M35 -113Q37 -79 -4 -54Q-21 -57 -63 -40L-86 0H-82L-65 -29Q-42 -48 -9 -45Q13 -46 27 -66L50 -28L34 -70Z",
        bark,
      );
      shape(
        "M-7 -53Q-55 -37 -71 0H-67Q-56 -30 -10 -41L-49 0H-43L-7 -30L14 0H19L6 -30Q25 -13 24 0H28Q28 -18 14 -34L1 -50Z",
        bark,
      );
      shape(
        "M-5 -53Q17 -73 34 -115C25 -72 11 -62 -5 -53M0 -50Q40 -72 79 -14Q36 -65 0 -50M-2 -42Q27 -29 42 -3Q32 -26 -2 -42M5 -32L23 -10L14 -25Z",
        rim,
      );
    }
    shape(
      "M-14 -118C-62 -89 -37 -61 -103 -1L-106 0C-53 -55 -70 -104 -14 -121M-44 -84Q-56 -50 -93 -38Q-66 -52 -49 -77Z",
      bark,
    );
    // Elliptic leaf clusters, darker underneath and along the outside bank.
    for (const [cx, cy, radius] of [
      [-78, -132, 43],
      [-29, -163, 63],
      [25, -193, 57],
      [74, -147, 39],
      [106, -122, 23],
      [-7, -121, 28],
    ]) {
      oval(cx, cy, radius * 1.04, radius * 0.72, -0.14, distant ? "#35624b" : "#123f34");
      for (let i = 0; i < 42; i++) {
        const a = rnd() * 2 * Math.PI;
        const r = Math.sqrt(rnd()) * radius;
        const u = cx + Math.cos(a) * r;
        const v = cy + Math.sin(a) * r * 0.72;
        const lit = (u - cx - v + cy) / radius + rnd() * 0.95;
        const dark = distant ? "#35624b" : "#123f34";
        oval(u, v, 10, 6, -0.3, dark);
        for (let j = 0; j < 8; j++) {
          const angle = rnd() * Math.PI * 2;
          const color =
            lit < 0.3 ? dark : lit + rnd() > 2.3 ? "#adbb52" : lit > 1 ? "#608f49" : "#2d6741";
          oval(u + Math.cos(angle) * 9, v + Math.sin(angle) * 6, 2 + rnd() * 3, 1.5, angle, color);
        }
      }
    }
    ink.restore();
    reflect(line);
    for (let j = 0; j < 36; j++) {
      const u = x + (rnd() - 0.5) * 210 * scale;
      const v = line + Math.abs(scale) * rnd() * 5;
      oval(u, v, 1 + rnd() * 12, 0.45, 0, j % 5 ? "#1538339c" : "#ded68099");
    }
    scene.drawImage(layer, 0, 0, 600, 270);
    ink.clearRect(0, 0, 600, 270);
  };
  stand(241, 159, -0.39, true);
  stand(468, 164, 0.47, true);
  stand(164, 177, -0.62, true);
  stand(550, 190, -0.94, false);
  stand(93, 216, 1.24, false);

  plate.hidden = false;
}
