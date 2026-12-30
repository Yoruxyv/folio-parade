import test from "node:test";
import assert from "node:assert/strict";
import { Flock } from "../src/scene/flock.ts";
import { drawBird } from "../src/scene/bird.ts";
import { landingSites, matchSites } from "../src/scene/formation.ts";

function advance(flock, start, end, hz = 60) {
  for (let i = 1; i <= Math.round((end - start) * hz); i++) {
    const t = start + i / hz;
    flock.step(1 / hz, t, -2000, -2000, Math.sin(t * 0.25));
  }
}

test("both levels of detail articulate the wings independently of roll and trim in a glide", () => {
  const positions = (phase, glide, depth) => {
    const vertices = [];
    const vertex = (x, y) => vertices.push({ x, y });
    const pen = {
      beginPath() {},
      moveTo: vertex,
      lineTo: vertex,
      fill() {},
      quadraticCurveTo(_u, _v, x, y) {
        vertex(x, y);
      },
    };
    drawBird(pen, 0, 0, 20, phase, 0, 0, glide, depth);
    return vertices.filter((v) => Math.abs(v.x) > 7).map((v) => v.y);
  };
  for (const depth of [0, 1]) {
    const up = positions(0, 0, depth),
      down = positions(Math.PI, 0, depth);
    assert(up.length >= 2 && up.every((y) => y < -4));
    assert(down.length >= 2 && down.every((y) => y > 2));
    assert(positions(0, 1, depth).every((y) => y < -1 && y > -4));
  }
});

test("each bird gets its own nearby landing site, including at the highest tier", () => {
  const sites = landingSites(800);
  assert.deepEqual(landingSites(200), sites.slice(0, 200));
  const shuffled = sites.slice().reverse();
  const matched = matchSites(shuffled, sites);
  assert.equal(new Set(matched).size, 800);
  assert.deepEqual(matched, shuffled);
});

test("neighbor steering and pointer deflection both affect flight", () => {
  const a = new Flock(8, 308),
    b = new Flock(8, 308),
    c = new Flock(8, 308);
  const first = a.birds[0];
  Object.assign(a.birds[1], { x: first.x + 3, y: first.y, depth: first.depth });
  const { x, y } = first;
  a.step(1 / 60, 1 / 60, -2000, -2000, 0);
  b.step(1 / 60, 1 / 60, -2000, -2000, 0);
  c.step(1 / 60, 1 / 60, x + 40, y, 0);
  assert(a.birds[0].vx < b.birds[0].vx);
  assert(c.birds[0].vx < b.birds[0].vx);
  assert.notEqual(a.birds[0].phase, a.birds[1].phase);
});

test("the moving flock converges, articulates and disperses across supported time steps", () => {
  for (const hz of [30, 60, 120]) {
    const flock = new Flock(205, 193);
    const anchors = flock.birds.slice();
    flock.stir(1);
    advance(flock, 0, 2, hz);
    assert.equal(flock.strength, 0);
    const initial = anchors.map((b) => [b.x, b.y]);
    flock.gather(24);
    assert.deepEqual(
      anchors.map((b) => [b.x, b.y]),
      initial,
    );
    advance(flock, 2, 6, hz);
    assert.equal(flock.strength, 1);
    const group = anchors.filter((b) => b.site);
    assert(group.length >= 0.9 * flock.count);
    const error =
      group.reduce((sum, b) => sum + Math.hypot(b.tx - b.x, b.ty - b.y), 0) /
      group.length;
    assert(error < 15, "landing sites must be reached by physical movement");
    assert(group.some((b) => b.x < 150) && group.some((b) => b.x > 789));
    assert(
      group.some((b) => b.x > 465 && b.x < 554 && b.y < 210),
      "head",
    );
    assert(
      group.some((b) => b.x > 367 && b.x < 506 && b.y > 495),
      "tail",
    );
    const wing = group.filter((b) => b.site.x > 730);
    const head = group.filter(
      (b) => b.site.x > 465 && b.site.x < 540 && b.site.y < 240,
    );
    const meanY = (birds) =>
      birds.reduce((sum, b) => sum + b.y, 0) / birds.length;
    const spread = () => meanY(wing) - meanY(head);
    const start = spread();
    advance(flock, 6, 8, hz);
    assert(
      Math.abs(start - spread()) > 38,
      "outer primaries flex relative to the head",
    );
    advance(flock, 8, 12, hz);
    assert.equal(flock.strength, 0);
    assert(
      anchors.every((b, i) => flock.birds[i] === b),
      "the same population survives dissolution",
    );
    assert(
      anchors.every((b) => b.x >= 36 && b.x <= 964 && b.y >= 44 && b.y <= 622),
    );
  }
});

test("reversed choices change flight direction without introducing a new graphic", () => {
  const a = new Flock(191, 453),
    b = new Flock(191, 453);
  a.pose(2);
  b.pose(3);
  const bill = (flock) =>
    flock.birds.find((b) => b.site?.x === 649 && b.site?.y === 194);
  assert(bill(a).x > 600 && bill(b).x < 400);
  let fills = 0;
  a.draw({
    save() {},
    restore() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    fill() {
      fills++;
    },
  });
  assert.equal(fills, a.count);
  a.setCount(150);
  a.release(true);
  assert.equal(a.strength, 0);
  assert.equal(a.count, 150);
  assert(a.birds.every((b) => !b.site && b.fade === 1));
  assert.deepEqual(
    a.birds.map((b) => [b.x, b.y]),
    new Flock(150, 453).birds.map((b) => [b.x, b.y]),
  );
});

test("restart, abort, time gaps and adaptive tiers keep the simulation bounded", () => {
  const m = new Flock(380, 2);
  m.gather(3);
  advance(m, 0, 1);
  m.gather(2);
  m.setCount(181);
  assert.equal(m.count, 380);
  m.release();
  advance(m, 1, 3);
  assert.equal(m.count, 181);
  assert.equal(m.birds.length, m.count);
  const positions = m.birds.map((b) => [b.x, b.y]);
  m.step(12, 15, -2000, -2000, 0);
  assert(
    m.birds.every(
      (b, i) => Math.hypot(b.x - positions[i][0], b.y - positions[i][1]) < 9,
    ),
  );
  m.setCount(420);
  advance(m, 15, 16);
  m.gather(5);
  advance(m, 16, 20);
  assert.equal(m.count, 420);
  assert.equal(m.strength, 1);
  assert(
    m.birds.every(
      (b) =>
        Number.isFinite(b.phase + b.x + b.y) &&
        Math.hypot(b.vx, b.vy) <= 256.001,
    ),
  );
});

test("the bill stays clear of the other wing and the fork is visible on small phones", () => {
  const plan = landingSites(144);
  assert.equal(plan[0].x, 649);
  const tip = plan[0];
  assert(
    plan.some(({ x, y }) => x > 596 && x < 640 && Math.abs(y - tip.y) < 24),
    "the bill connects to the face",
  );
  const gap = plan
    .filter(({ x, y }) => x > tip.x && y < 270)
    .map(({ x, y }) => Math.hypot(x - tip.x, y - tip.y));
  assert(Math.min(...gap) > 45, "leave a gap by the bill");
  assert(
    plan.some(({ x, y }) => x < 249 && y > 459),
    "upper tail feather",
  );
  assert(
    plan.some(({ x, y }) => x > 330 && y > 534),
    "lower tail feather",
  );
  assert(
    plan.some(({ x, y }) => x < 136 && y < 149),
    "near wingtip",
  );
  assert(
    plan.some(({ x, y }) => x > 830 && y < 137),
    "far wingtip",
  );
});

test("the bank releases the tips first. The core follows and the deferred tier resumes", () => {
  for (const n of [146, 232, 610]) {
    const f = new Flock(n, 8753);
    f.gather(2);
    f.setCount(n - 10);
    advance(f, 0, 7);
    const rim = f.birds.filter(
      (b) => b.site && (b.site.x < 148 || b.site.x > 815 || b.site.y > 525),
    );
    const core = f.birds.filter(
      (b) =>
        b.site &&
        b.site.x > 440 &&
        b.site.x < 540 &&
        b.site.y > 305 &&
        b.site.y < 374,
    );
    const basis = new Map(
      f.birds.map((b) => [b, { x: b.x, y: b.y, phase: b.phase }]),
    );
    const meanTravel = (group) =>
      group.reduce(
        (sum, b) =>
          sum + Math.hypot(b.x - basis.get(b).x, b.y - basis.get(b).y),
        0,
      ) / group.length;
    advance(f, 7, 8.9);
    assert.equal(f.count, n);
    assert(meanTravel(rim) > 1.5 * meanTravel(core));
    assert(
      core.every((b) => basis.get(b).phase < b.phase),
      "individual wingbeats continue",
    );
    advance(f, 8.9, 11.5);
    assert.equal(f.count, n - 10);
    assert.equal(f.birds.length, f.count);
    assert(meanTravel(core) > 40);
  }
});
