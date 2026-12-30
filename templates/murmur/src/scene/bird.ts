// One silhouette in units of the open wingspan. The flock owns all motion.
const ink = ["#342244ec", "#242044f7", "#191a37", "#101435"] as const;

// A reusable projection for synchronous draws. Keep no canvas reference between frames.
const pen = {
  x: 0,
  y: 0,
  a: 0,
  b: 0,
  start(ctx: CanvasRenderingContext2D, u: number, v: number) {
    ctx.moveTo(
      this.x + u * this.a - v * this.b,
      this.y + u * this.b + v * this.a,
    );
  },
  line(ctx: CanvasRenderingContext2D, u: number, v: number) {
    ctx.lineTo(
      this.x + u * this.a - v * this.b,
      this.y + u * this.b + v * this.a,
    );
  },
  bend(
    ctx: CanvasRenderingContext2D,
    c: number,
    d: number,
    u: number,
    v: number,
  ) {
    ctx.quadraticCurveTo(
      this.x + c * this.a - d * this.b,
      this.y + c * this.b + d * this.a,
      this.x + u * this.a - v * this.b,
      this.y + u * this.b + v * this.a,
    );
  },
};

/** Clockwise roll in radians, signed yaw from -1 to 1, depth from far to near. */
export function drawBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  span: number,
  phase: number,
  bank: number,
  heading: number,
  glide: number,
  depth: number,
): void {
  // The wrist leads the primaries. Fold on recovery, spread on the power stroke.
  const power = Math.sin(phase) * (1 - glide);
  // A glider still trims its wings slightly in the slower glide phase.
  const lift = Math.cos(phase) * (1 - 0.96 * glide);
  const fold = Math.max(0, -power);
  const yaw = Math.abs(heading);
  const near = depth > 0.68 || span > 32;
  const wrist = 0.225 - 0.05 * lift * lift - 0.028 * fold;
  const reach = 0.5 - 0.073 * lift * lift - 0.08 * fold;
  const arm = -0.078 - 0.13 * lift - 0.044 * glide;
  const tip = -0.066 - 0.263 * lift - 0.124 * power - 0.078 * glide;
  const chord = 0.063 + 0.021 * power;
  const turn = 0.025 * heading;

  // Scale and roll the points directly to avoid changing the canvas matrix for every wing.
  pen.x = x;
  pen.y = y;
  pen.a = Math.cos(bank) * span;
  pen.b = Math.sin(bank) * span;
  ctx.fillStyle =
    ink[depth < 0.22 ? 0 : depth < 0.48 ? 1 : depth < 0.78 ? 2 : 3];
  ctx.beginPath();

  // Foreshorten the turning wing and sweep both primary tips behind the body.
  const r = 1 - 0.22 * yaw - 0.11 * heading;
  const l = 1 - 0.22 * yaw + 0.11 * heading;
  const sweep = -0.023 * heading * (1 + 0.72 * fold);
  const rw = wrist * r,
    lw = -wrist * l;
  const rt = reach * r + sweep,
    lt = -reach * l + sweep;

  const hx = 0.109 * heading,
    hy = -0.059 + 0.026 * yaw;
  const tx = -0.196 * heading,
    ty = 0.154 - 0.086 * yaw;
  const wx = 0.047 - 0.032 * yaw,
    wy = 0.036 * heading;
  if (!near) {
    // At a few pixels wide a wrist-guided arc on either side preserves the wingbeat.
    const top = 2 * arm - 0.5 * tip;
    const bottom = top + 1.4 * chord;
    pen.start(ctx, lt, tip + turn);
    pen.bend(ctx, lw, top + turn, -0.026, -0.025);
    pen.line(ctx, 0.026, -0.025);
    pen.bend(ctx, rw, top - turn, rt, tip - turn);
    pen.bend(ctx, rw, bottom - turn, 0.03, 0.045);
    pen.line(ctx, -0.03, 0.045);
    pen.bend(ctx, lw, bottom + turn, lt, tip + turn);
    pen.start(ctx, hx * 1.47, hy * 1.28);
    pen.line(ctx, wx, wy);
    pen.line(ctx, tx, ty);
    pen.line(ctx, -wx, -wy);
    ctx.fill();
    return;
  }

  // Trace both wings clockwise so overlaps with the shoulder remain solid.
  pen.start(ctx, -0.025, -0.022);
  pen.line(ctx, 0.025, -0.022);
  pen.bend(ctx, rw * 0.53, arm * 0.75 - 0.035, rw, arm - turn);
  pen.bend(ctx, (rw + rt) * 0.5, (arm + tip) * 0.5 - 0.022, rt, tip - turn);

  pen.line(ctx, rt * 0.81 + rw * 0.19, tip * 0.81 + arm * 0.19 + 0.008 - turn);
  pen.line(ctx, rt * 0.91 + rw * 0.09, tip * 0.91 + arm * 0.09 + 0.013 - turn);
  pen.bend(
    ctx,
    rw * 0.64 + rt * 0.36,
    arm * 0.76 + tip * 0.24 + chord,
    rw,
    arm + chord - turn,
  );
  pen.bend(ctx, rw * 0.5, arm * 0.42 + 0.041, 0.026, 0.039);
  pen.line(ctx, -0.026, 0.039);
  pen.bend(ctx, lw * 0.5, arm * 0.42 + 0.041, lw, arm + chord + turn);

  pen.bend(
    ctx,
    lw * 0.64 + lt * 0.36,
    arm * 0.76 + tip * 0.24 + chord,
    lt * 0.91 + lw * 0.09,
    tip * 0.91 + arm * 0.09 + 0.013 + turn,
  );
  pen.line(ctx, lt * 0.81 + lw * 0.19, tip * 0.81 + arm * 0.19 + 0.008 + turn);
  pen.line(ctx, lt, tip + turn);
  pen.bend(ctx, (lw + lt) * 0.5, (arm + tip) * 0.5 - 0.022, lw, arm + turn);
  pen.bend(ctx, lw * 0.53, arm * 0.75 - 0.035, -0.025, -0.022);

  // Project the keel, head, bill and forked tail onto the same banked plane.
  pen.start(ctx, hx * 1.48, hy * 1.28);
  pen.line(ctx, hx + wx * 0.27, hy + wy * 0.27);
  pen.bend(
    ctx,
    hx * 0.92 + wx * 0.8,
    hy + wy * 0.83,
    hx * 0.55 + wx * 0.83,
    hy * 0.69 + wy * 0.83,
  );
  pen.bend(
    ctx,
    1.46 * wx,
    1.44 * wy,
    tx * 0.63 + wx * 0.52,
    ty * 0.63 + wy * 0.52,
  );
  pen.line(ctx, tx + wx, ty + wy);
  pen.line(ctx, tx * 0.74, ty * 0.74);
  pen.line(ctx, tx - wx, ty - wy);
  pen.line(ctx, tx * 0.63 - wx * 0.52, ty * 0.63 - wy * 0.52);
  pen.bend(
    ctx,
    -1.46 * wx,
    -1.44 * wy,
    hx * 0.55 - wx * 0.83,
    hy * 0.69 - wy * 0.83,
  );
  pen.bend(
    ctx,
    hx * 0.92 - wx * 0.8,
    hy - wy * 0.83,
    hx - wx * 0.27,
    hy - wy * 0.27,
  );
  pen.line(ctx, hx * 1.48, hy * 1.28);
  ctx.fill();
}
