// A low-frequency field of slopes. Different oblique slices drive the
// arriving crests, the return swell and the reflected gold on their tips.
const slopes = new Float32Array(256 * 256);
let seed = 1761;
for (let i = 0; i < slopes.length; i++) {
  seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
  slopes[i] = seed / 0x80000000;
}

function sample(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z);
  const a = x - i,
    b = z - j;
  const l = i & 255,
    r = (i + 1) & 255;
  const u = (j & 255) << 8,
    v = ((j + 1) & 255) << 8;
  const p = slopes[u + l] * (1 - a) + slopes[u + r] * a;
  const q = slopes[v + l] * (1 - a) + slopes[v + r] * a;
  return p * (1 - b) + q * b;
}

function surface() {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) throw new Error("Canvas is unavailable.");
  return context;
}

export class Lake {
  private view = surface();
  private field = surface();
  private frame?: ImageData;

  draw(
    ctx: CanvasRenderingContext2D,
    source: HTMLCanvasElement,
    horizon: number,
    sunX: number,
    sunY: number,
    radius: number,
    t: number,
    warmth: number,
    wind: number,
  ) {
    const w = source.width,
      h = source.height - horizon;
    if (!w || h < 1 || horizon < 1 || radius < 1) return;
    const view = this.view,
      field = this.field;
    const rows = Math.min(130, h);
    const cols = Math.min(159, Math.ceil(w / 5));
    if (
      field.canvas.width !== cols ||
      field.canvas.height !== rows ||
      !this.frame
    ) {
      field.canvas.width = cols;
      field.canvas.height = rows;
      view.canvas.width = Math.min(136, Math.ceil(w / 7));
      view.canvas.height = 29;
      this.frame = field.createImageData(cols, rows);
    }
    // Drop high spatial frequencies before reflection. All scene texture
    // stays inside the renderer, with no readback from the main canvas.
    const altitude = Math.min(
      horizon,
      (0.2 + 0.03 * Math.min(1, w / source.height)) * source.height,
    );
    const mw = view.canvas.width;
    view.drawImage(source, 0, horizon - altitude, w, altitude, 0, 0, mw, 29);

    // Rough facets spread the solar disc into a soft diffuse halo.
    // Paint the reflected sunlight itself from the moving surface below.
    const relY = sunY - horizon + altitude;
    view.save();
    view.scale(mw / w, 29 / altitude);
    const glow = view.createRadialGradient(
      sunX,
      relY,
      radius * 0.72,
      sunX,
      relY,
      radius * 1.95,
    );
    glow.addColorStop(0, "rgba(255,178,117,.95)");
    glow.addColorStop(0.28, "rgba(255,170,130,.8)");
    glow.addColorStop(1, "rgba(255,169,144,0)");
    view.fillStyle = glow;
    view.fillRect(0, 0, w, altitude);
    view.restore();

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    const pixels = this.frame.data;
    const breeze = wind * 0.63;
    const elevation = (horizon - sunY) / radius;
    const level =
      (0.77 + 0.23 * warmth) *
      Math.max(0.38, Math.min(1, elevation * 0.46 - 0.61));
    // Far terrain compresses into the foot of each ridge, with
    // progressively wider sky reflection toward the viewer.
    ctx.save();
    ctx.translate(0, horizon);
    ctx.scale(1, -1);
    const far = Math.ceil(0.22 * h);
    ctx.drawImage(view.canvas, 0, 5, mw, 24, 0, -far, w, far);
    ctx.drawImage(view.canvas, 0, 0, mw, 5, 0, -h, w, h - far);
    // Short broken ripples shift sections of the shore by just a few pixels.
    // Each strip follows a different patch of swell.
    for (let j = 0; j < 28; ++j) {
      const d = (j + 0.5) / 28;
      const z = (12 * d) / (1 + d);
      const shift = sample(1.37 * j, 0.48 * t + 7);
      const slide = sample(z - t * 0.34, 0.5 * z + t * 0.07);
      const sw = 0.16 + 0.15 * (1 + slide);
      const start = ((0.618 * j + 1) % 1) * (1 - sw);
      const move = shift * 0.026;
      ctx.globalAlpha = 0.33 + slide * 0.16;
      ctx.drawImage(
        view.canvas,
        start * mw,
        Math.min(28, 28 - 22 * d + shift * 2.4),
        sw * mw,
        1,
        (start + move) * w,
        -Math.max(1, Math.round((d + 0.018) * far)),
        sw * w,
        Math.max(1, 0.025 * far),
      );
    }
    ctx.restore();
    const dx = w / (cols * radius),
      offset = dx * 0.5 - sunX / radius;
    let i = 0;
    for (let y = 0; y < rows; y++) {
      const d = (y + 0.5) / rows;
      const scale = 1 / (1 + 1.88 * d);
      const z = d * scale * 168;
      const crest = sample(z - t * 1.24, 2 * z + t * 1.8);
      const swell = sample(z * 0.65 + 0.36 * t, 9.4 + breeze);
      const spread = 1 / (0.37 + d * 0.82);
      const power = level * (0.56 + 0.4 * (1 - Math.exp(-16 * d)));
      const v1 = z + 0.67 * t,
        v2 = 2.41 * z - 0.82 * t;
      const drift = breeze - 0.39 * t,
        returnDrift = 0.52 * t;
      for (let x = 0; x < cols; x++) {
        const lateral = x * dx + offset;
        const u = lateral * scale;
        const a = sample(1.4 * u + drift, v1 + 0.35 * u);
        const b = sample(3.5 * u + returnDrift, v2 - 0.46 * u);
        const slope = 0.5 * a + 0.38 * b + 0.09 * crest + 0.03 * swell;
        // Outside the narrow cone of direct light, the diffuse
        // contribution is small enough to ignore specular glints.
        const trough = 48 * Math.abs(slope) + 1;
        const color = slope > 0 ? 221 : 39;
        if (Math.abs(lateral) > 4.8) {
          pixels[i++] = color;
          pixels[i++] = color;
          pixels[i++] = color;
          pixels[i++] = trough;
          continue;
        }
        const across = lateral * spread - 0.39 * a;
        const path = 1 / (1 + 0.82 * across * across);
        const align = Math.max(
          0,
          1 - Math.abs(across - 0.93 * (b - a) - 0.42 * swell) * 0.93,
        );
        const light = Math.max(0, 1 - 4.6 * Math.abs(slope - 0.14 + d * 0.18));
        const spark = align * light;
        const ray =
          power *
          (157 * path + 328 * spark + 64 / (1 + 0.24 * lateral * lateral)) *
          Math.min(1, 4.8 - Math.abs(lateral));
        const alpha = ray + trough;
        const mixture = ray / alpha;
        pixels[i++] = color + (255 - color) * mixture;
        pixels[i++] = color + (162 + 90 * spark - color) * mixture;
        pixels[i++] = color + (92 + 110 * spark - color) * mixture;
        pixels[i++] = alpha;
      }
    }
    const tint = ctx.createLinearGradient(0, horizon, 0, source.height);
    tint.addColorStop(0, "rgba(83,67,103,.08)");
    tint.addColorStop(0.145, "rgba(112,82,121,.28)");
    tint.addColorStop(0.245, "rgba(158,92,117,.49)");
    tint.addColorStop(0.59, "rgba(96,67,99,.72)");
    tint.addColorStop(1, "rgba(30,31,64,.85)");
    ctx.fillStyle = tint;
    ctx.fillRect(0, horizon, w, h);
    field.putImageData(this.frame, 0, 0);
    ctx.drawImage(field.canvas, 0, horizon, w, h);
    // Small, foreshortened crests catch the same light as the broader facets.
    ctx.fillStyle = "#fff0b8";
    for (let j = 1; j <= 90; j++) {
      const d = (j * 0.618034) % 1;
      const phase = t * (0.5 + 0.4 * d) + j * 2.13;
      const across = 0.21 * Math.sin(phase * 0.57) + 0.34 * Math.sin(j * 46.73);
      const levelAtCrest =
        0.5 + 0.5 * Math.cos(phase + 0.45 * Math.sin(t + 13 * d));
      ctx.globalAlpha = level * (0.55 - d * 0.31) * levelAtCrest ** 2;
      const x = sunX + across * radius * (0.52 + d * 1.5);
      const y = horizon + h * d * 0.81 + Math.sin(phase) * d * 2;
      ctx.fillRect(
        x,
        y,
        (0.024 + 0.14 * d) * radius * (0.4 + levelAtCrest),
        0.55 + d * 0.94,
      );
    }
    ctx.restore();
  }
}
