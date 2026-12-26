// A two-plate illustration. The detailed canopy and roots are drawn only once.
export function illustrate(plate: HTMLElement) {
  const canvas = plate.querySelector("canvas");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const land = document.createElement("canvas");
  land.width = 1200;
  land.height = 540;
  const background = land.getContext("2d");
  if (!background) return;
  let c: CanvasRenderingContext2D = background;
  let seed = 813;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const leaf = (x: number, y: number, r: number, t: number, a: number, fill: string) => {
    c.beginPath();
    c.ellipse(x, y, r, t, a, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  };
  const twig = (path: string, w: number, color: string) => {
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke(new Path2D(path));
  };
  c.scale(2, 2);
  c.lineCap = "round";
  const sky = c.createLinearGradient(0, 0, 0, 228);
  sky.addColorStop(0, "#98b9a1");
  sky.addColorStop(0.55, "#f8dc8e");
  sky.addColorStop(1, "#f79963");
  c.fillStyle = sky;
  c.fillRect(0, 0, 600, 270);
  for (let n = 0; n < 210; n++) leaf(rnd() * 600, rnd() * 180, rnd() * 50, 0.6, 0, "#fff6d236");
  leaf(389, 103, 46, 46, 0, "#fff6c4");
  for (let i = 0; i < 3; i++) {
    const hue = ["#c4ac66", "#819863", "#44785a"][i];
    for (let x = 0; x < 610; x += 2) {
      let y = 136 + i * 16 + 8 * Math.sin(x * 0.026 + i) + Math.cos(x * 0.058 - i) * 4 + rnd() * 4;
      leaf(x, y, 6, 5, 0, hue);
      c.fillStyle = hue;
      c.fillRect(x, y, 6, 180);
      for (let f = 0; f < 5; f++) leaf(x + rnd() * 6, y - rnd() * 10, 1, 1.6, -1, hue);
    }
  }
  for (let i = 0; i < 7; i++) {
    let x = 298 + i * 9,
      y = 50 + Math.sin(i * 0.74) * 9 - rnd() * 7;
    twig(`M` + x + " " + y + "q4 -1 6 4q2 -6 7 -6", 1.2, "#224735");
  }
  function tree(x: number, y: number, k: number) {
    c.save();
    c.translate(x, y);
    c.scale(k, Math.abs(k));
    const dark = "#102f2a",
      light = "#568355";
    for (let i = 0; i < 28; i++) {
      let x = 33 + rnd() * 20,
        y = -55 + rnd() * 55,
        X = rnd() * 180 - 84;
      let path =
        "M" +
        x +
        " " +
        y +
        "C" +
        (x - 18) +
        " " +
        (y + 45) +
        " " +
        X +
        " -25 " +
        X +
        " " +
        (22 + rnd() * 38);
      twig(path, 1 + rnd() * 5, dark);
      if (i % 4 === 0) twig(path, 0.8, light);
    }
    const crown: [number, number][] = [];
    function split(x: number, y: number, d: number, a: number, n: number): void {
      let X = x + Math.sin(a) * d,
        Y = y - Math.cos(a) * d;
      let path =
        "M" + x + " " + y + "Q" + (x + Math.sin(a) * d * 0.22) + " " + (Y + 8) + " " + X + " " + Y;
      twig(path, Math.pow(n, 1.9) * 0.85 + 1.2, dark);
      if (n > 1) {
        c.save();
        c.translate(n * n * 0.31, 0);
        twig(path, n * 0.62, light);
        c.restore();
      }
      if (n > 0)
        for (let i = -1; i <= 1; i++)
          split(X, Y, d * (0.54 + rnd() * 0.37), a * 0.78 + i * 0.85 + 0.48 * rnd() - 0.24, n - 1);
      else crown.push([X, Y]);
    }
    split(36, -22, 48, -0.47, 5);
    for (const [x, y] of crown) leaf(x, y, 14, 10, 0, "#193f33");
    for (const [x, y] of crown) {
      for (let i = 0; i < 13; i++) {
        let X = x + (rnd() - 0.5) * 40,
          Y = y + (rnd() - 0.55) * 26;
        leaf(
          X,
          Y,
          1 + rnd() * 4,
          0.7 + rnd() * 1.4,
          rnd() * 2 - 1,
          ["#24553a", "#104238", "#387249", "#648c45", "#afbc58"][Math.floor(Math.pow(rnd(), 1.75) * 5)],
        );
      }
    }
    c.restore();
  }
  tree(519, 185, -0.63);
  tree(207, 189, 0.82);
  tree(79, 197, 1.09);
  tree(600, 206, -1.17);
  c.fillStyle = "#fff4c139";
  for (let i = 0; i < 14500; i++) c.fillRect(rnd() * 600, rnd() * 230, rnd() * 1.26, 0.62);
  c = ctx;
  c.scale(2, 2);
  const water = c.createLinearGradient(0, 110, 0, 270);
  water.addColorStop(0, "#67b19a");
  water.addColorStop(1, "#042f33");
  const glints = Array.from({ length: 320 }, () => [rnd() * 600, rnd(), rnd() * 14 + 0.6]);
  const reflectedSun = c.createLinearGradient(300, 0, 476, 0);
  reflectedSun.addColorStop(0, "#ffea9000");
  reflectedSun.addColorStop(0.5, "#ffe59247");
  reflectedSun.addColorStop(1, "#ffea9000");
  function draw(level: number, phase: number) {
    const h = 211 - level * 0.92;
    c.drawImage(land, 0, 0, 600, 270);
    c.fillStyle = water;
    c.fillRect(0, h, 600, 270 - h);
    c.globalAlpha = 0.51;
    for (let y = 0; y < 270 - h; y += 1) {
      const d = (1 + y * 0.06) * (Math.sin(y * 0.4 - phase) * 1.6 + 1.4 * Math.cos(y * 0.94 + phase));
      c.drawImage(land, 0, (h - y * 0.73 - 1) * 2, 1200, 2, d - 8, h + y, 616, 1.2);
    }
    c.globalAlpha = 1;
    c.fillStyle = reflectedSun;
    c.fillRect(300, h, 176, 270 - h);
    for (let [x, t, r] of glints) {
      const Y = h + t * t * (268 - h),
        X = x + Math.sin(phase + t * 80) * 6;
      leaf(
        X,
        Y,
        r * (1 - t * 0.5),
        0.3 + r * 0.023,
        0,
        Math.abs(x - 389) < 44 - t * 20 ? "#fffcc7c9" : "#aee9c74d",
      );
    }
    for (let i = 0; i < 15; i++) {
      const x = 160 + Math.sin(1.7 * i) * 60 + 10 * i + level * 0.6 + Math.sin(phase) * 7,
        y = h + 16 + (270 - h - 24) * ((i * 0.657) % 1);
      leaf(x, y, 5, 1.7, -0.17, "#092d29");
      leaf(x - 6, y + 1, 2.7, 1.3, 1.55, "#092d29");
    }
  }
  draw(36, 0);
  plate.hidden = false;
}
