import { drawAthlete } from "./athlete.ts";
import { stride } from "./gait.ts";
import { number, unitFor, clock, readingAt, type Split } from "./traces.ts";

type Side = "a" | "b";
const ink = "#201545",
  red = "#ef451a";
const clamp = (x: number) => Math.min(1, Math.max(0, x));

// The renderer samples an exact record for the live pose and each exposure.
// Distance on the fixed ruler is always cumulative work. The ground ticks move
// beneath it like a camera tracking a sprint, so the foot stays on the same tick
// during the stance portion of the stride.
export class Lane {
  readonly el: HTMLElement;
  private track: HTMLElement;
  private name: HTMLElement;
  private amount: HTMLElement;
  private detail: HTMLElement;
  private surface: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private image: HTMLImageElement;
  private side: Side;
  private width = 0;
  private height = 0;
  private pad = 0;
  private scale = 0;
  private cycles = 7;
  private unit = "";
  private singular?: string;
  private total = 1;
  private finish = 0;
  private last = -1;
  private frozen = false;
  constructor(side: Side) {
    this.side = side;
    this.el = document.getElementById("lane-" + side)!;
    this.track = this.el.querySelector(".runway")!;
    this.surface = this.el.querySelector("canvas")!;
    this.name = this.el.querySelector(".lane-build")!;
    this.amount = this.el.querySelector(".lane-work")!;
    this.detail = this.el.querySelector(".lane-time")!;
    this.image = document.querySelector("#athlete")!;
    this.ctx = null;
    try {
      if (typeof Path2D === "function")
        this.ctx = this.surface.getContext("2d");
    } catch {
      /* The measured marker and values work without Canvas. */
    }
  }
  set(
    name: string,
    unit: string,
    total: number,
    finish: number,
    singular?: string,
  ) {
    this.singular = singular;
    this.name.textContent = name;
    this.unit = unit;
    this.total = total;
    this.finish = finish;
    this.last = -1;
    this.frozen = false;
  }
  size() {
    const w = this.track.clientWidth,
      h = this.track.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.last = -1;
    this.frozen = false;
    this.surface.width = Math.round(w * dpr);
    this.surface.height = Math.round(h * dpr);
    this.ctx?.setTransform(
      this.surface.width / w,
      0,
      0,
      this.surface.height / h,
      0,
      0,
    );
    this.scale = Math.min((h - 6) / 1605, w / 2650);
    this.pad = Math.ceil(this.scale * 785);
    const actual = (w - 2 * this.pad) / (stride * this.scale);
    this.cycles = Math.ceil(2 * Math.max(7, actual)) / 2;
  }
  draw(rows: Split[], index: number) {
    if (index === this.last || !this.width) return;
    this.last = index;
    const row = rows[index];
    const done = row.at >= this.finish;
    if (done && this.frozen) return;
    this.frozen = done;
    this.el.classList.toggle("finished", done);
    const value = done ? this.total : row[this.side];
    const progress = value === null ? null : value / this.total;
    this.amount.textContent =
      value === null
        ? "No sample"
        : number(value) + " " + unitFor(value, this.unit, this.singular);
    this.detail.textContent = done
      ? "Final " + clock(this.finish)
      : value === null
        ? "Unknown"
        : "In progress";
    const paint =
      !!this.ctx && this.image.complete && !!this.image.naturalWidth;
    const x = (p: number) => this.pad + (this.width - 2 * this.pad) * p;
    this.track.style.setProperty(
      "--mark",
      progress === null ? "-20px" : x(progress) + "px",
    );
    this.track.classList.toggle("has-figure", paint);
    const ctx = this.ctx;
    if (!ctx || !paint) return;
    const h = this.height,
      w = this.width,
      s = this.scale;
    ctx.clearRect(0, 0, w, h);
    if (progress === null) return;
    const base = h - 64 * s,
      stop = x(1),
      pos = x(progress);
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1;
    ctx.strokeStyle = ink;
    ctx.setLineDash([s * 120, s * 150]);
    ctx.lineDashOffset =
      progress * (this.cycles * stride * s - (w - this.pad * 2));
    ctx.beginPath();
    ctx.moveTo(0, base);
    ctx.lineTo(w, base);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.23;
    ctx.beginPath();
    ctx.ellipse(pos, base + 1, 285 * s, 22 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = red;
    ctx.fillRect(stop - 1, 0, 2, h);
    // The two tails of the finish tape separate on the completed sample.
    if (!done) {
      ctx.beginPath();
      ctx.moveTo(stop, 0);
      ctx.lineTo(stop + 18 * s, 0);
      ctx.lineTo(stop + 78 * s, h * 0.48);
      ctx.lineTo(stop + 18 * s, h);
      ctx.lineTo(stop, h);
      ctx.lineTo(stop + 36 * s, h * 0.48);
      ctx.closePath();
      ctx.fill();
    }
    const draw = (v: number, alpha: number) => {
      ctx.save();
      ctx.translate(x(v), base);
      ctx.scale(s, s);
      ctx.globalAlpha = alpha;
      const phase = (this.side === "a" ? 0.75 : 0.25) + (v - 1) * this.cycles;
      const dip = clamp((v - 0.925) / 0.075);
      drawAthlete(ctx, this.image, phase, 0.44 * clamp(1 - v * 7) + dip * dip);
      ctx.restore();
    };
    // The finish photograph shows the captured poses at four earlier marks
    // on this lane's clock. Skip missing, zero and duplicate observations.
    const stops = done ? [0.8, 0.6, 0.4, 0.2] : [0.055, 0.0275];
    let previous = 0;
    for (const [i, offset] of stops.entries()) {
      const past =
        rows[
          readingAt(
            rows,
            done
              ? Math.round(this.finish * (1 - offset) * 1e6) / 1e6
              : row.at - offset * this.finish,
          )
        ][this.side];
      if (past !== null && past < value! && past > previous) {
        draw(
          past / this.total,
          done ? 0.19 + i * 0.132 : i === 0 ? 0.115 : 0.25,
        );
        previous = past;
      }
    }
    if (done) {
      // The shutter freezes one real observation. This sight line marks the
      // measured anchor, independent of where the painted chest reaches.
      ctx.fillStyle = ink;
      for (let row = 0; row < 14; row++) {
        const step = h / 14;
        ctx.fillRect(stop + (row % 2) * step, row * step, step, step);
      }
    }
    draw(progress, 1);
    const bend = clamp((progress - 0.93) / 0.07);
    if (bend > 0) {
      ctx.save();
      ctx.translate(stop, 0);
      ctx.scale(s, s);
      const ht = h / s;
      ctx.fillStyle = red;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(
        20 + 180 * bend,
        ht * 0.31,
        40 + 280 * bend,
        ht * 0.32,
      );
      ctx.lineTo(125 + 280 * bend, ht * 0.3);
      ctx.lineTo(90 + 280 * bend, ht * 0.35);
      ctx.lineTo(180 + 280 * bend, ht * 0.38);
      ctx.quadraticCurveTo(190 * bend, ht * 0.39, 0, 0);
      ctx.fill();
      if (done) {
        ctx.beginPath();
        ctx.moveTo(0, ht);
        ctx.quadraticCurveTo(40, ht * 0.61, 388, ht * 0.64);
        ctx.lineTo(321, ht * 0.68);
        ctx.lineTo(408, ht * 0.72);
        ctx.quadraticCurveTo(80, ht * 0.67, 0, ht);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}
