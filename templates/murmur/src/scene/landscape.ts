import { Lake } from "./lake.ts";

export type Plane =
  "range" | "hills" | "pines" | "grain" | "cirrus" | "wind0" | "wind1";
type Art = Record<Plane, HTMLImageElement>;
const { sin, cos, exp, PI, min, max } = Math;
export const windAt = (t: number) =>
  0.61 * sin(0.318 * t + 0.2) +
  0.29 * cos(0.143 * t) +
  0.1 * sin(0.797 * t + 4);
export const solar = (t: number, compact: boolean) => {
  // A single evening that asymptotically settles above the far ridge.
  const dusk = 1 - exp(-t / 106);
  return {
    x: (compact ? 0.554 : 0.682) + 0.042 * dusk,
    y: (compact ? 0.523 : 0.453) + 0.076 * dusk,
    warmth:
      0.64 + 0.22 * sin(t * 0.13 + 0.3) + 0.13 * cos(t * 0.24) + 0.01 * dusk,
    dusk,
  };
};
function makeContext(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("Canvas is unavailable.");
  return ctx;
}
export class Landscape {
  private lake = new Lake();
  private lastSky = -1;
  private lastLift = 0;
  private upper = makeContext(document.createElement("canvas"));
  private output: CanvasRenderingContext2D;
  private art: Art;
  private speckle: CanvasPattern | null;
  constructor(canvas: HTMLCanvasElement) {
    this.output = makeContext(canvas);
    this.art = Object.fromEntries(
      Array.from(
        document.querySelectorAll<HTMLImageElement>("[data-plane]"),
        (v) => [v.dataset.plane, v],
      ),
    ) as Art;
    this.speckle = this.art.grain.naturalWidth
      ? this.upper.createPattern(this.art.grain, "repeat")
      : null;
  }
  size(w: number, h: number) {
    for (const c of [this.upper, this.output]) {
      if (c.canvas.width !== w || c.canvas.height !== h) {
        this.lastSky = -1;
        c.canvas.width = w;
        c.canvas.height = h;
      }
    }
  }
  draw(t: number, compact: boolean, viewX: number, tier = 2, lift = 0) {
    const ctx = this.upper,
      end = this.output,
      { width: w, height: h } = ctx.canvas;
    const wind = windAt(t),
      sun = solar(t, compact),
      warmth = sun.warmth + 0.32 * lift;
    const horizon = Math.round((compact ? 0.706 : 0.704) * h);
    const sx = w * sun.x,
      sy = h * sun.y,
      r = compact ? min(0.098 * w, h * 0.062) : h * 0.067;
    const mw = compact ? max(w * 1.35, h * 0.99) : w * 1.085;
    const mh = compact ? min(h * 0.174, w * 0.295) : min(h * 0.244, w * 0.225);
    const left = compact ? -0.537 * (mw - w) : -0.061 * w;
    // Clouds travel only a few pixels per second. Reuse the full sky between
    // updates, while the lake takes fresh samples and glints on its own clock.
    const skyChanged =
      Math.abs(lift - this.lastLift) > 0.57 ||
      t - this.lastSky >= [0.31, 0.22, 0.095][tier]!;
    if (skyChanged) {
      this.lastLift = lift;
      this.lastSky = t;
      const sky = ctx.createLinearGradient(0, 0, 0, horizon);
      const dusk = sun.dusk;
      sky.addColorStop(0, "#30325f");
      sky.addColorStop(0.15, "#544887");
      sky.addColorStop(0.3, "#836199");
      sky.addColorStop(0.46, "#b2749a");
      sky.addColorStop(0.61, "#e68a8e");
      sky.addColorStop(0.735, "#ffab7d");
      sky.addColorStop(0.84, "#ffd490");
      sky.addColorStop(1, "#ffb99a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizon);
      ctx.fillStyle =
        "rgba(52,35,92," + (0.024 * max(0, 1 - warmth) + dusk * 0.17) + ")";
      ctx.fillRect(0, 0, w, horizon);
      // Scatter rose over the reading side, amber over the distant valley.
      const wash = ctx.createRadialGradient(
        w * 0.232,
        h * (compact ? 0.24 : 0.361),
        0,
        w * 0.23,
        h * 0.36,
        w * 0.425,
      );
      wash.addColorStop(
        0,
        compact ? "rgba(60,44,94,.33)" : "rgba(255,198,179,.51)",
      );
      wash.addColorStop(1, "rgba(225,168,178,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, horizon);
      const bloom = ctx.createRadialGradient(
        sx,
        sy,
        0,
        sx,
        sy,
        r * (5.2 + 0.83 * lift),
      );
      bloom.addColorStop(0, "rgba(255,230,155,.86)");
      bloom.addColorStop(
        0.22,
        "rgba(255,181,111," + (0.6 + warmth * 0.12) + ")",
      );
      bloom.addColorStop(
        0.48,
        "rgba(255," + (142 + 44 * lift) + ",98," + (0.31 + lift * 0.15) + ")",
      );
      bloom.addColorStop(1, "rgba(255,123,78,0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, horizon);
      // A small number of fixed, faint stars. No star motion or twinkling.
      ctx.fillStyle = "#fff6df";
      for (let i = 1; i < 113; i++) {
        const a = (i * 137.8 * sin(i * 0.17)) % 1,
          b = (i * 721.05 * cos(i * 3.58)) % 1;
        ctx.globalAlpha = (1 - Math.abs(b)) * 0.54;
        ctx.beginPath();
        ctx.arc(
          w * Math.abs(a),
          h * 0.214 * Math.abs(b),
          max(0.36, r * (0.004 + (0.009 * (i % 9)) / 9)),
          0,
          PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      const disc = ctx.createLinearGradient(0, sy - r, 0, sy + r);
      disc.addColorStop(0, "#fff9d8");
      disc.addColorStop(0.54, "#fff4c4");
      disc.addColorStop(1, "#ffe6a7");
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, 2 * PI);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,222,.71)";
      ctx.lineWidth = max(0.7, w / 1480);
      ctx.stroke();

      // Each cloud bank has its own speed and wind shear. Endpoints are transparent.
      const drift = t * 0.0042 + 0.0045 * sin(0.36 * t);
      const cloud = (
        a: HTMLImageElement,
        x: number,
        y: number,
        cw: number,
        ch: number,
        alpha: number,
        rotation: number,
      ) => {
        if (!a.naturalWidth) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.drawImage(a, -cw * 0.5, -ch * 0.5, cw, ch);
        ctx.restore();
      };
      const period = (v: number) => ((v + 1.3) % 3.6) - 1.3;
      const high = compact ? 1.35 : 1;
      cloud(
        this.art.wind1,
        w * period(0.48 + drift * 0.54),
        h * (0.182 + 0.005 * wind),
        1.97 * w,
        h * 0.225,
        0.23 + warmth * 0.13 - 0.19 * lift,
        -0.063,
      );
      cloud(
        this.art.wind0,
        w * period(0.95 + drift * 0.94),
        h * (0.311 + 0.004 * wind),
        1.36 * w * high,
        h * 0.198,
        0.34 + 0.074 * sin(0.295 * t),
        -0.15,
      );
      cloud(
        this.art.cirrus,
        w * (0.809 + 0.104 * sin(0.053 * t) + 0.013 * sin(0.24 * t)),
        h * (0.254 + 0.022 * cos(0.045 * t)),
        w * 0.59 * high,
        h * 0.412,
        0.81 + sin(0.14 * t) * 0.067,
        -0.012,
      );
      cloud(
        this.art.wind1,
        w * period(-0.38 + drift),
        h * 0.361,
        w * 1.34,
        h * 0.152,
        0.27,
        0.069,
      );
      cloud(
        this.art.wind0,
        w * period(0.876 + drift * 1.56),
        sy - r * 0.51,
        w * 1.55,
        h * 0.1,
        0.4 + 0.124 * sin(0.13 * t),
        -0.038,
      );
      cloud(
        this.art.wind1,
        w * period(0.06 + drift * 1.62),
        sy + r * 0.56,
        w * 1.04,
        h * 0.12,
        0.42 + 0.07 * wind,
        0.018,
      );
      // Occlusion is painted back to front, with mist between distinct ridges.
      const ridge = this.art.range,
        near = this.art.hills;
      if (ridge.naturalWidth)
        ctx.drawImage(
          ridge,
          left + viewX * 0.001 * w,
          horizon - mh,
          mw,
          mh + 0.25,
        );
      else {
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = ["#b3899e", "#987a98", "#675d86", "#353960"][i]!;
          ctx.beginPath();
          ctx.moveTo(0, horizon);
          for (let j = 0; j <= 240; j++) {
            const y =
              0.77 -
              i * 0.156 +
              0.094 * sin(j * 0.084 + i * 2.38) +
              0.042 * cos(j * 0.263 + i * 4) +
              0.026 * sin(j * 1.75 + 1.08 * i);
            ctx.lineTo((j / 240) * w, horizon - mh * y);
          }
          ctx.lineTo(w, horizon);
          ctx.fill();
        }
      }
      const haze = ctx.createLinearGradient(0, horizon - mh, 0, horizon);
      haze.addColorStop(0, "rgba(255,196,155,0)");
      haze.addColorStop(
        0.52,
        "rgba(255,191,163," + (0.072 + 0.053 * warmth) + ")",
      );
      haze.addColorStop(1, "rgba(222,166,198,.16)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, horizon - mh, w, mh);
      cloud(
        this.art.wind1,
        w * (0.57 + 0.11 * sin(0.043 * t)),
        horizon - 0.39 * mh,
        1.17 * w,
        mh * 0.5,
        0.21 + 0.048 * sin(0.2 * t),
        0,
      );
      if (near.naturalWidth)
        ctx.drawImage(
          near,
          left + viewX * 0.0021 * w,
          horizon - (mh * 201) / 280,
          mw,
          (mh * 201) / 280 + 0.45,
        );
      const last = ctx.createRadialGradient(
        sx,
        horizon - 0.37 * mh,
        0,
        sx,
        horizon - 0.37 * mh,
        mh * 1.7,
      );
      last.addColorStop(
        0,
        "rgba(255,171,108," + (0.075 + 0.11 * warmth + 0.055 * lift) + ")",
      );
      last.addColorStop(1, "rgba(255,150,118,0)");
      ctx.fillStyle = last;
      ctx.fillRect(0, horizon - mh, w, mh);
      // Small pools of light follow the contour of the near lakeshore.
      ctx.save();
      for (let j = 0; j < 44; j++) {
        const u = 0.1 + 0.81 * Math.abs(sin(j * 51.78));
        const x = left + viewX * 0.0021 * w + mw * (0.74 + 0.23 * u);
        const y = horizon - mh * (0.017 + 0.145 * u + 0.03 * sin(j * 2.14));
        ctx.globalAlpha =
          (0.37 + 0.45 * sun.dusk) * (0.77 + 0.2 * sin(0.72 * t + j));
        ctx.fillStyle = j % 3 ? "#ffe591" : "#ffb263";
        ctx.fillRect(x, y, 0.55 + mw * 0.00066, 0.4 + mh * 0.003);
      }
      ctx.restore();
      if (this.speckle) {
        ctx.save();
        ctx.globalAlpha = 0.115;
        ctx.globalCompositeOperation = "soft-light";
        ctx.fillStyle = this.speckle;
        ctx.fillRect(0, 0, w, horizon);
        ctx.restore();
      }
    }
    if (skyChanged)
      end.drawImage(ctx.canvas, 0, 0, w, horizon, 0, 0, w, horizon);
    this.lake.draw(end, ctx.canvas, horizon, sx, sy, r, t, warmth, wind);
    // Clip the near shore on intervening water frames. This avoids repainting
    // the full sky and accumulating alpha at the pine needles.
    if (this.art.pines.naturalWidth) {
      end.save();
      if (!skyChanged) {
        end.beginPath();
        end.rect(0, horizon, w, h - horizon);
        end.clip();
      }
      const pw = compact ? min(h * 0.344, w * 0.556) : (mw * 666) / 1672;
      const ph = compact ? pw : (mh * 659) / 280;
      end.drawImage(
        this.art.pines,
        (compact ? -pw * 0.164 : left) + viewX * 0.003 * w,
        horizon - (ph * 516) / 659,
        (pw * 959) / 666,
        (ph * 1100) / 659,
      );
      end.restore();
    }
  }
}
