import { test } from "node:test";
import assert from "node:assert/strict";
import { solar } from "../src/scene/landscape.ts";
import { quality, geometry } from "../src/scene/engine.ts";

test("sky light settles at a bounded dusk over long sessions", () => {
  for (const compact of [true, false]) {
    const a = solar(0, compact),
      b = solar(28, compact),
      c = solar(20000, compact);
    assert(a.x < b.x && b.x < c.x && a.y < b.y && b.y < c.y && c.y < 0.61);
    assert.notEqual(a.warmth, b.warmth);
    assert(c.warmth > 0 && c.warmth <= 1.01);
  }
});
test("the foreground remains in frame on small screens and backing pixels are capped", () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1280, 720],
    [3840, 2160],
  ]) {
    const mobile = w < 820;
    const q = [0, 1, 2].map((n) => quality(w, h, mobile, 3, n));
    const { left, span, top } = geometry(w, h, mobile, Math.min(225, h * 0.29));
    assert(left >= 0 && left + span <= w + 0.001 && top >= 0);
    assert(q.every((a) => a.ratio ** 2 * w * h <= 1860001));
    assert(q[0].birdCount < q[1].birdCount && q[1].birdCount < q[2].birdCount);
  }
});
