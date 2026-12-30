import { Flock } from "./flock.ts";
import { Landscape, windAt } from "./landscape.ts";

export const step = 1 / 60;
export const compactQuery = "(max-width:820px),(max-aspect-ratio:10/11)";
export function geometry(
  w: number,
  h: number,
  compact: boolean,
  ceiling: number,
) {
  const span = compact
    ? Math.min(0.99 * w, Math.max(1, (h * 0.61 - ceiling) * 1.85))
    : Math.min(w * 0.535, h * 0.839);
  const x = compact ? w * 0.5 : w * 0.7325;
  const y = compact ? Math.max(ceiling + span * 0.284, h * 0.419) : h * 0.343;
  return { span, left: x - span * 0.5, top: y - span * 0.33 };
}
export function quality(
  w: number,
  h: number,
  compact: boolean,
  dpr: number,
  tier: number,
) {
  const budget = [455000, 840000, 1860000][tier]!;
  const birdCount = (
    compact ? (w < 525 ? [146, 192, 232] : [198, 278, 346]) : [294, 442, 610]
  )[tier]!;
  const ratio = Math.min(
    compact ? 2 : 1.45,
    Math.max(1, dpr),
    Math.sqrt(budget / (w * h)),
  );
  return {
    birdCount,
    ratio,
    birdRatio: Math.min(Math.max(1.2, dpr), compact ? 2.4 : 1.68),
    fps: [10, 15, 30][tier]!,
  };
}
export class Scene {
  private land: Landscape;
  private sky: CanvasRenderingContext2D;
  private flock: Flock;
  private visible = true;
  private suspended = false;
  private last = -1;
  private tick = -1;
  private time = 0;
  private credit = 0;
  private weather = -1;
  private compact = matchMedia(compactQuery);
  private tier: number;
  private fps = 24;
  private frames = 0;
  private total = 0;
  private late = 0;
  private request = 0;
  private bounds!: ReturnType<typeof geometry>;
  private x = -2000;
  private y = -2000;
  private drift = 0;
  private aim = 0;
  private lastTouch = -1;
  private w = 0;
  private h = 0;
  private maxTier = 2;
  private hero: HTMLElement;
  private heading: HTMLElement;
  private onTick: (time: number) => void;
  constructor(
    hero: HTMLElement,
    heading: HTMLElement,
    paused: boolean,
    onTick: (t: number) => void,
  ) {
    this.hero = hero;
    this.heading = heading;
    this.onTick = onTick;
    this.suspended = paused;
    this.land = new Landscape(hero.querySelector<HTMLCanvasElement>("#land")!);
    const ctx = hero
      .querySelector<HTMLCanvasElement>("#flight")
      ?.getContext("2d");
    if (!ctx) throw new Error("Flight layer unavailable.");
    this.sky = ctx;
    if (hero.dataset.density === "light") this.maxTier = 0;
    this.tier = Math.min(
      this.maxTier,
      navigator.hardwareConcurrency < 5 ? 1 : 2,
    );
    this.flock = new Flock(
      quality(
        hero.clientWidth,
        hero.clientHeight,
        this.compact.matches,
        devicePixelRatio,
        this.tier,
      ).birdCount,
      Number(hero.dataset.seed) || 8753,
    );
    this.resize();
    hero.classList.add("ready");
    const size = new ResizeObserver(() => this.resize());
    size.observe(hero);
    size.observe(heading);
    const camera = new IntersectionObserver(([entry]) => {
      this.visible = !!entry?.isIntersecting;
      this.manage();
    });
    camera.observe(hero);
    document.addEventListener("visibilitychange", () => this.manage());
    window.addEventListener("pagehide", () => {
      this.visible = false;
      this.manage();
    });
    window.addEventListener("pageshow", () => {
      this.visible = this.hero.getBoundingClientRect().bottom > 0;
      this.manage();
    });
    window.addEventListener("resize", () => this.resize());
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "touch") this.touch(e);
    });
    hero.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") this.touch(e);
    });
    hero.addEventListener("pointerleave", () => {
      this.x = this.y = -2000;
      this.aim = 0;
    });
    this.manage();
  }
  private touch(e: PointerEvent) {
    if (this.suspended) return;
    const r = this.hero.getBoundingClientRect();
    this.x =
      ((e.clientX - r.left - this.bounds.left) * 1000) / this.bounds.span;
    this.y = ((e.clientY - r.top - this.bounds.top) * 1000) / this.bounds.span;
    this.aim = ((e.clientX - r.left) / this.w) * 2 - 1;
    this.lastTouch = this.time;
  }
  private resize() {
    this.w = this.hero.clientWidth;
    this.h = this.hero.clientHeight;
    const w = this.w,
      h = this.h;
    if (!w || !h) return;
    const compact = this.compact.matches,
      q = quality(w, h, compact, devicePixelRatio, this.tier);
    this.land.size(Math.round(w * q.ratio), Math.round(h * q.ratio));
    this.fps = q.fps;
    this.flock.setCount(q.birdCount);
    this.bounds = geometry(
      w,
      h,
      compact,
      this.heading.offsetTop +
        this.heading.clientHeight -
        parseFloat(getComputedStyle(this.heading).paddingBottom) +
        3,
    );
    const { span, left, top } = this.bounds,
      canvas = this.sky.canvas;
    canvas.style.inset = top + "px auto auto " + left + "px";
    canvas.style.width = span + "px";
    canvas.style.height = span * 0.66 + "px";
    const bw = Math.max(1, Math.round(span * q.birdRatio));
    if (canvas.width !== bw) canvas.width = bw;
    const bh = Math.max(1, Math.round(span * 0.66 * q.birdRatio));
    if (canvas.height !== bh) canvas.height = bh;
    this.sky.setTransform(canvas.width / 1000, 0, 0, canvas.height / 660, 0, 0);
    this.paint(true);
  }
  private paint(refresh = false) {
    if (refresh || this.time - this.weather >= 1 / this.fps - 0.00001) {
      this.land.draw(
        this.time,
        this.compact.matches,
        this.drift,
        this.tier,
        this.flock.strength,
      );
      this.weather = this.time;
    }
    this.sky.clearRect(0, 0, 1000, 660);
    this.flock.draw(this.sky);
  }
  private manage() {
    cancelAnimationFrame(this.request);
    this.last = -1;
    this.credit = 0;
    this.frames = this.total = this.late = 0;
    if (!document.hidden && !this.suspended && this.visible)
      this.request = requestAnimationFrame(this.frame);
  }
  private frame = (ms: number) => {
    if (this.last < 0) this.last = ms;
    const dt = Math.max(0, ms - this.last) * 0.001;
    this.last = ms;
    this.credit += Math.min(0.08333, dt);
    if (this.credit + 1e-7 >= step) {
      while (this.credit + 1e-7 >= step) {
        this.time += step;
        this.credit -= step;
        if (this.time - this.lastTouch > 1.5) {
          this.x = this.y = -2000;
          this.aim = 0;
        }
        this.drift += (this.aim - this.drift) * 0.038;
        this.onTick(this.time);
        this.flock.step(step, this.time, this.x, this.y, windAt(this.time));
      }
      this.paint();
    }
    // Ignore layout transients, cap recovery work, and change tiers infrequently.
    this.late = dt > 0.037 ? this.late + 1 : 0;
    if (this.late >= 6 && this.tier > 0 && this.time - this.tick > 0.7) {
      this.tier--;
      this.tick = this.time;
      this.total = this.frames = this.late = 0;
      this.resize();
    } else if (dt > 0 && dt < 0.25 && this.time > 0.6) {
      this.total += dt;
      this.frames++;
      if (this.total > 2.3) {
        const avg = this.total / this.frames;
        let target = this.tier;
        if (avg > 0.03 && this.tier) target--;
        else if (
          avg < 0.018 &&
          this.tier < this.maxTier &&
          this.time - this.tick > 18
        )
          target++;
        this.total = 0;
        this.frames = 0;
        if (target !== this.tier) {
          this.tier = target;
          this.tick = this.time;
          this.resize();
        }
      }
    }
    this.request = requestAnimationFrame(this.frame);
  };
  pause(value: boolean) {
    this.suspended = value;
    this.manage();
  }
  get elapsed() {
    return this.time;
  }
  stir(id: number) {
    this.flock.stir(id);
  }
  gather(id: number) {
    if (this.suspended) {
      this.flock.pose(id);
      this.paint();
    } else this.flock.gather(id);
  }
  release() {
    this.flock.release(this.suspended);
    if (this.suspended) this.paint();
  }
}
