import { drawBird } from "./bird.ts";
import { landingSites, matchSites, type Point } from "./formation.ts";

const { sin, cos, min, max, sqrt, abs, PI } = Math;
const clamp = (v: number, lo: number, hi: number) => max(lo, min(hi, v));
function ease(v: number) {
  const u = clamp(v, 0, 1);
  return u * u * (3 - 2 * u);
}
// Seconds relative to the second distinct project. A short delay in the
// outer primaries is the difference between an articulated stroke and a flap.
function down(time: number) {
  return ease((time - 4.06) / 1.21) * ease((6.84 - time) / 1.39);
}
const duration = 10.4;
const capacity = 800;
const cell = 42,
  stride = 26;

type Bird = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bank: number;
  heading: number;
  phase: number;
  glide: number;
  depth: number;
  size: number;
  seed: number;
  lane: number;
  exitPhase: number;
  path: number;
  spread: number;
  fade: number;
  fromX: number;
  fromY: number;
  tx: number;
  ty: number;
  site: Point | null;
};

/** One continuously evolving population. Coordinates are local to a 1000 × 660
 * flight window. The owner provides a fixed step, elapsed seconds and the camera. */
export class Flock {
  private readonly birds: Bird[] = [];
  private readonly heads = new Int16Array(stride * 18);
  private readonly next = new Int16Array(capacity);
  private readonly sites: Point[];
  private seed: number;
  private wanted: number;
  private active: number;
  private rejoined = false;
  private clock = 0;
  private started = -99;
  private end = -99;
  private tapped = -99;
  private cue = 0;
  private direction = 1;
  private bend = 0;
  private scale = 1;
  private amount = 0;

  constructor(count: number, seed: number) {
    this.seed = ((seed >>> 0) % 2147483646) + 1;
    this.active = this.wanted = clamp(Math.round(count), 1, capacity);
    this.scale = this.spanScale();
    this.sites = landingSites(this.active);
    for (let i = 0; i < this.active; i++) this.birds.push(this.createBird(1));
  }
  get strength() {
    return this.amount;
  }
  get count() {
    return this.active;
  }

  private random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  private spanScale() {
    return clamp(Math.sqrt(600 / this.active), 0.92, 1.83);
  }

  private createBird(fade: number): Bird {
    const depth = this.random();
    const b: Bird = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      ax: 0,
      ay: 0,
      bank: this.random() * 0.8 - 0.4,
      heading: 0,
      phase: this.random() * PI * 2,
      glide: this.random(),
      depth,
      size: 10.6 + depth * depth * 14.6 + this.random() * 5.5,
      seed: this.random() * PI * 2,
      lane: Math.floor(this.random() * 3) - 1,
      exitPhase: 0,
      path: this.random() * PI * 2,
      spread: (this.random() + this.random() - 1) * 2.05,
      fade,
      fromX: 0,
      fromY: 0,
      tx: 0,
      ty: 0,
      site: null,
    };
    this.place(b);
    return b;
  }

  private place(b: Bird) {
    this.stream(b, this.clock, 0);
    b.x = clamp(b.tx, 45, 955);
    b.y = clamp(b.ty, 55, 610);
    this.stream(b, this.clock + 0.2, 0);
    b.vx = clamp((b.tx - b.x) * 5, -90, 90);
    b.vy = clamp((b.ty - b.y) * 5, -72, 72);
  }

  setCount(n: number) {
    this.wanted = clamp(Math.round(n), 1, capacity);
    if (this.clock >= this.end) this.resize();
  }
  private resize() {
    while (this.birds.length < this.wanted) this.birds.push(this.createBird(0));
    this.active = this.wanted;
  }

  stir(order: number) {
    this.tapped = this.clock;
    this.cue = (order % 997) * 0.71;
  }

  gather(order: number) {
    this.started = this.clock;
    this.end = this.started + duration;
    this.tapped = -99;
    this.direction = order % 2 ? -1 : 1;
    this.bend = sin(order * 2.19);
    this.amount = 0;
    const n = Math.round(this.active * 0.986);
    if (n > this.sites.length)
      this.sites.push(...landingSites(n).slice(this.sites.length));
    const start: Point[] = [];
    for (let i = 0; i < this.active; i++) {
      const b = this.birds[i]!;
      b.fromX = b.x + b.vx * 0.18;
      b.fromY = b.y + b.vy * 0.18;
      b.site = null;
      if (i < n)
        start.push({ x: 500 + (b.fromX - 500) * this.direction, y: b.fromY });
    }
    const slots = matchSites(start, this.sites.slice(0, n));
    for (let i = 0; i < n; i++) this.birds[i]!.site = slots[i]!;
    // Half the ribbon is outbound and half is returning. Preserve each wing's
    // horizontal order into the first free stream, avoiding a collision of
    // all the birds at center screen when the silhouette releases.
    const orderByX = this.birds
      .slice(0, n)
      .sort((a, b) => a.site!.x - b.site!.x);
    for (let j = 0; j < n; j++) {
      const b = orderByX[j]!;
      const phase = this.direction * PI * ((j + 0.5) / n - 0.5);
      b.exitPhase = (j % 2 === 0 ? phase : PI - phase) + 0.1 * sin(b.seed);
    }
    this.rejoined = false;
  }

  /** The same landing sites for a still, explicitly requested by reduced motion. */
  pose(order: number) {
    if (this.wanted !== this.active || this.birds.length !== this.active)
      this.release(true);
    this.gather(order);
    this.started -= 4.0;
    this.end -= 4.0;
    this.amount = 1;
    this.beat(4);
    for (const b of this.birds) {
      if (!b.site) continue;
      this.formation(b, b.site, 4.0);
      b.x = b.tx;
      b.y = b.ty;
      b.vx = b.vy = 0;
    }
  }
  release(still = false) {
    this.end = min(this.end, this.clock + 0.5);
    this.tapped = -99;
    if (!still) return;
    // No simulation steps are scheduled when paused. Put the same birds back
    // on their stream immediately, including any deferred tier change.
    this.end = this.clock;
    this.amount = 0;
    this.resize();
    this.birds.length = this.active;
    this.scale = this.spanScale();
    for (const b of this.birds) {
      b.site = null;
      b.fade = 1;
      this.place(b);
    }
  }

  // A broad moving ribbon supplies a loose route. Its three streams separate
  // and rejoin as their wind and individual phase drift in and out of step.
  private stream(b: Bird, t: number, focus: number) {
    const p =
      b.path + t * (0.172 + 0.038 * b.depth) + 0.12 * sin(t * 0.44 + b.path);
    const q = 0.5 + Math.asin(0.976 * sin(p)) * 0.36;
    const u = q * (1 - 0.18 * focus);
    const drift = b.lane * 0.19 * sin(t * 0.57 + 0.5);
    const sweep = sin(
      t * 0.54 - 7.8 * u + 0.61 + drift + 0.57 * sin(4.6 * u - t * 0.92),
    );
    const fold = cos(10.4 * u + t * 0.78);
    const gap = 18 + 36 * sin(4 * u + t * 0.91 + 0.7);
    const width =
      (42 + 15 * sin(t * 0.85 + 8 * u)) * (1.08 - 0.39 * (2 * u - 1) ** 2);
    b.tx =
      73 +
      835 * u +
      46 * sin(0.63 * t + u * 4) +
      20 * b.lane * cos(2.4 * u - t) +
      27 * cos(b.seed + t * 0.69) +
      focus * (60 + 32 * sin(this.cue)) +
      40 * sin(8 * u - t * 0.4) * sin(PI * u);
    b.ty =
      314 +
      (79 - 20 * sin(t * 0.35)) * sweep +
      33 * fold +
      31 * sin(t * 0.49 + u * 0.82) +
      (b.lane * gap + b.spread * width + 18 * sin(t * 1.4 + b.seed)) *
        (1 - 0.55 * focus) +
      focus * (46 + 26 * sin(6 * u + this.cue));
  }

  // An upstroke, a held glide, one power stroke and a bank. The wrists trail
  // the shoulders. Compute the common motion once per tick, then let each bird
  // chase its own moving destination with finite acceleration and damping.
  private travel = 0;
  private climb = 0;
  private roll = 0;
  private stroke = 0;
  private wrist = 0;
  private rudder = 0;
  private featherLift = 0;
  private headPitch = 0;
  private tailPitch = 0;
  private beat(t: number) {
    const bend = this.bend;
    this.stroke = down(t);
    this.wrist = down(t - 0.33);
    this.roll = -0.04 + 0.154 * ease((t - 4.28) / 2.16) + 0.024 * bend;
    this.travel = -37 + 83 * ease((t - 2.14) / 6.77);
    this.climb =
      13 -
      20 * ease((t - 1) / 3) -
      16 * this.wrist +
      22 * ease((t - 5.5) / 2) +
      3 * sin(t * 1.9 + bend);
    this.featherLift = 19 * ease((t - 1) / 2) * ease((5 - t) / 1.8);
    this.headPitch = 6 * sin(t * 2.08) + 11 * this.stroke;
    this.tailPitch = 8 * sin(t * 1.54 + bend);
    this.rudder = 14 * sin(t * 1.31 + bend) - 9 * this.stroke;
  }

  private formation(b: Bird, p: Point, t: number) {
    const x = p.x - 500;
    const wing =
      p.y < 405 && (x < 0 || p.y >= 273 || x > 160)
        ? ease((abs(x) - 55) / 335)
        : 0;
    const tail = ease((p.y - 406) / 153);
    const end = wing * wing;
    const turn = this.roll;
    const head = x > -75 && x < 160 ? ease((300 - p.y) / 132) : 0;
    const dx =
      x +
      this.travel +
      wing * x * (0.043 * this.stroke - 0.061 * this.wrist) +
      tail * this.rudder +
      head * 7 * this.stroke;
    const dy =
      p.y +
      this.climb +
      wing * x * turn +
      end * (9 * sin(t * 2.94 + x * 0.009) + 4 * this.bend) +
      69 * wing * this.stroke +
      end * (63 * this.wrist - this.featherLift) +
      tail * this.tailPitch +
      head * this.headPitch;
    const goalX = 500 + dx * this.direction + 2.3 * sin(t * 2.5 + b.seed);
    const goalY = dy + 2.6 * cos(t * 2.3 + b.path);

    if (t >= 2.83) {
      b.tx = goalX;
      b.ty = goalY;
      return;
    }
    // Each of the rising shoulder streams peels away from the breast
    // along its own arc before resolving into the outer flight feathers.
    const u = ease(
      (t - 0.04 - 0.14 * b.depth - 0.045 * b.lane) /
        (2.2 + 0.24 * wing + 0.13 * sin(b.seed)),
    );
    const arc = sin(PI * u);
    const sx = ease((abs(x) - 69) / 75) * ease((435 - p.y) / 96);
    const stream = sin(x * 0.011 + this.bend + t * 0.55);
    b.tx =
      b.fromX +
      (goalX - b.fromX) * u +
      arc * (sx * Math.sign(x) * 53 * this.direction + 13 * b.lane + 16 * turn);
    const h = b.fromY + (goalY - b.fromY) * u;
    const line = 340 + 76 * stream - 105 * wing + 70 * tail;
    b.ty =
      h +
      arc *
        (0.65 * (line - h) + 26 * b.lane + 33 * stream - 51 * wing + 46 * tail);
  }

  step(dt: number, time: number, px: number, py: number, wind: number) {
    if (!(dt > 0)) return;
    dt = min(dt, 1 / 30);
    this.clock = time;
    if (time >= this.end && this.active !== this.wanted) this.resize();
    this.scale += (this.spanScale() - this.scale) * dt * 2.6;
    const t = time - this.started;
    const left = this.end - time;
    if (left > 0) this.beat(t);
    // Retune the unobserved free-flight current while the birds are
    // banking together. A manual interruption must preserve the old stream.
    if (!this.rejoined && left > 3.7 && left < 4.4) {
      this.rejoined = true;
      for (const b of this.birds)
        if (b.site) {
          b.path =
            b.exitPhase -
            (((this.end + 0.72) * (0.172 + 0.038 * b.depth)) % (2 * PI));
        }
    }
    this.amount = ease((t - 1.25) / 1.54) * ease((left - 1.09) / 1.55);
    const touchTime = time - this.tapped;
    const focus = ease(touchTime / 0.56) * ease((4.35 - touchTime) / 2.3);
    const n = this.active,
      birds = this.birds;
    this.heads.fill(-1);
    for (let i = 0; i < n; i++) {
      const b = birds[i]!;
      const h =
        1 + Math.floor(b.x / cell) + stride * (1 + Math.floor(b.y / cell));
      this.next[i] = this.heads[h]!;
      this.heads[h] = i;
    }

    // Read the old state of every neighbor before integrating any bird.
    for (let i = 0; i < n; i++) {
      const b = birds[i]!;
      const x = b.x,
        y = b.y;
      const cx = Math.floor(x / cell),
        cy = Math.floor(y / cell);
      let mx = 0,
        my = 0,
        dx = 0,
        dy = 0,
        pushX = 0,
        pushY = 0,
        weight = 0;
      const radius = (11 + b.depth * 3) * this.scale;
      let visits = 0;
      cells: for (let row = cy; row <= cy + 2; row++) {
        const base = row * stride + cx;
        for (let h = base; h <= base + 2; h++) {
          for (let j = this.heads[h]!; j !== -1; j = this.next[j]!) {
            if (i === j) continue;
            if (visits++ > 52) break cells;
            const other = birds[j]!;
            const rx = other.x - x,
              ry = other.y - y;
            const depth = 16 * (other.depth - b.depth);
            const d2 = rx * rx + ry * ry + depth * depth;
            if (d2 >= cell * cell) continue;
            const w = 1 - d2 / (cell * cell);
            mx += w * rx;
            my += w * ry;
            dx += w * (other.vx - b.vx);
            dy += w * (other.vy - b.vy);
            weight += w;
            if (d2 < radius * radius) {
              const repel = 34 * (radius / sqrt(1 + d2) - 1);
              pushX -= rx * repel;
              pushY -= ry * repel;
            }
          }
        }
      }
      // Release the edges in a wave. Varying by depth and seed prevents a
      // perfectly straight line from advancing through the wing.
      const edge =
        b.site && left > 0
          ? max(abs(b.site.x - 493) / 408, (b.site.y - 392) / 182)
          : 0;
      const gate =
        b.site && left > 0
          ? ease(t / 0.24) *
            ease(
              (left - 0.27 - 1.69 * edge - 0.33 * b.depth - 0.2 * sin(b.seed)) /
                1.26,
            )
          : 0;
      const cruise = 1 - gate;
      const social = 1 - 0.95 * gate;
      const gust = 1 - 0.9 * gate;
      let ax =
        (social * (mx * 4.4 + dx * 1.2)) / max(1, weight) +
        (1 - 0.94 * gate) * pushX;
      let ay =
        (social * (my * 4.4 + dy * 1.2)) / max(1, weight) +
        (1 - 0.94 * gate) * pushY;
      ax +=
        gust *
        (30 * wind +
          47 * sin(y * 0.017 + time * 1.33 + b.seed * 0.27) +
          28 * cos(b.path + time * 2.08));
      ay +=
        gust *
        (47 * cos(x * 0.022 - time * 1.12) + 26 * sin(b.seed + time * 2.27));
      const rx = x - px,
        ry = y - py;
      const r2 = rx * rx + ry * ry;
      if (r2 < 112 * 112) {
        const force = (440 * gust * (1 - sqrt(r2) / 112)) / sqrt(1 + r2);
        ax += force * rx;
        ay += force * ry;
      }
      if (cruise > 0) {
        this.stream(b, time, focus);
        ax += cruise * ((clamp(b.tx, 61, 939) - x) * 7.1 - b.vx * 4.3);
        ay += cruise * ((clamp(b.ty, 68, 590) - y) * 7.4 - b.vy * 4.4);
      }
      if (gate > 0 && b.site) {
        this.formation(b, b.site, t);
        const spring = 28 + 70 * ease((t - 1.33) / 1.55);
        const damp = 2 * sqrt(spring);
        ax += gate * ((clamp(b.tx, 57, 943) - x) * spring - b.vx * damp);
        ay += gate * ((clamp(b.ty, 57, 597) - y) * spring - b.vy * damp);
      }
      const limit = 245 + gate * 318;
      const norm = min(1, limit / sqrt(1 + ax * ax + ay * ay));
      b.ax = ax * norm;
      b.ay = ay * norm;
    }

    for (let i = 0; i < birds.length; i++) {
      const b = birds[i]!;
      if (i >= n) {
        b.fade = max(0, b.fade - dt * 1.35);
        if (!b.fade) continue;
        b.ax = -2 * b.vx;
        b.ay = -2 * b.vy;
      } else b.fade = min(1, b.fade + dt * 1.35);
      const turn = clamp(
        (b.vx * b.ay - b.vy * b.ax) / (2000 + b.vx * b.vx + b.vy * b.vy),
        -2,
        2,
      );
      b.vx += dt * b.ax;
      b.vy += dt * b.ay;
      const speed = sqrt(b.vx * b.vx + b.vy * b.vy);
      const scale = min(
        1,
        (166 + 90 * ease(t / 0.8) * ease(left / 1.2)) / max(speed, 0.01),
      );
      b.vx *= scale;
      b.vy *= scale;
      b.x = clamp(b.x + dt * b.vx, 36, 964);
      b.y = clamp(b.y + dt * b.vy, 44, 622);
      b.heading += (clamp(b.vx / 153, -0.81, 0.81) - b.heading) * dt * 5.4;
      b.bank +=
        (0.24 * turn + 0.24 * sin(time * 1.84 + b.seed) - b.bank) * dt * 5.6;
      const glide = ease(
        (sin(b.seed + time * (2.7 - b.depth * 0.68)) +
          0.29 -
          0.12 * abs(turn)) /
          0.93,
      );
      b.glide += (glide - b.glide) * dt * 10;
      b.phase +=
        dt *
        (25.4 -
          8.9 * b.depth +
          1.28 * cos(b.seed) +
          2.1 * abs(turn) +
          0.034 * speed +
          1.2 * wind) *
        (1 - 0.82 * b.glide);
    }
    while (birds.length > n && !birds[birds.length - 1]!.fade) birds.pop();
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    for (const b of this.birds) {
      // Gently reduce the size range inside the silhouette so that even
      // sparse tiers keep the bill and tail. Leave a margin for banked tips.
      const span = Math.min(
        67,
        (b.size + this.amount * (20 - b.size) * 0.23) *
          this.scale *
          ease(b.fade) *
          (1 + 0.34 * this.amount),
      );
      if (span > 0)
        drawBird(
          ctx,
          b.x,
          b.y,
          span,
          b.phase,
          b.bank,
          b.heading,
          b.glide,
          b.depth,
        );
    }
    ctx.restore();
  }
}
