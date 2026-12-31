import { test } from "node:test";
import assert from "node:assert/strict";
import { geometry, validPoint } from "../src/aim.ts";

for (const [name, w, h] of [
  ["butterfly", 1536, 1024],
  ["portrait", 1140, 1710],
  ["square", 1216, 1216],
  ["panorama", 2304, 768],
  ["bookplate", 1200, 800],
])
  test(name + " keeps the source spot centred at fractional widths", () => {
    for (const width of [182.25, 318.875, 507.125, 781.375]) {
      const height = (width * h) / w;
      for (const point of [
        { x: 0, y: 0 },
        { x: 100, y: 100 },
        { x: 86.23, y: 73.05 },
        { x: 2, y: 98 },
        { x: 99, y: 1 },
      ]) {
        const g = geometry(point, width, height, name === "bookplate" ? 0 : w);
        assert.ok(g.zoom > 1);
        if (name !== "bookplate") assert.ok(g.zoom * width <= w);
        for (const [axis, length] of [
          ["x", width],
          ["y", height],
        ]) {
          const { center, offset } = g[axis];
          assert.ok(center >= g.radius && center <= length - g.radius);
          assert.ok(
            Math.abs(
              offset + (length * g.zoom * point[axis]) / 100 - g.radius,
            ) < 1e-9,
          );
        }
      }
    }
  });
test("An undersized source falls back to an unmagnified view", () => {
  assert.equal(geometry({ x: 50, y: 50 }, 300, 200, 180).zoom, 1);
});
test("Accept percentage edges and reject malformed annotations", () => {
  assert.ok(validPoint({ x: 100, y: 0 }));
  for (const n of [NaN, -1, 101, "5", Infinity, null])
    assert.ok(!validPoint({ x: n, y: 50 }));
});

test("the sight keeps moving between adjacent targets when the rim is parked", () => {
  for (const edge of [0, 100]) {
    const inward = edge === 0 ? 1 : -1;
    const position = (delta) =>
      geometry(
        { x: edge + inward * delta, y: edge + inward * delta },
        338.875,
        225.9,
        1536,
      );
    const start = position(0);
    for (const delta of [0.1, 0.5, 1.2, 2]) {
      const next = position(delta);
      for (const [axis, size] of [
        ["x", 338.875],
        ["y", 225.9],
      ]) {
        assert.equal(start[axis].center, next[axis].center);
        const travelled = start[axis].offset - next[axis].offset;
        assert.ok(
          Math.abs(travelled - (inward * delta * size * start.zoom) / 100) <
            1e-9,
        );
      }
    }
  }
});

test("a small landscape photograph reserves real source pixels for the glass", () => {
  const width = 512;
  const lens = geometry({ x: 46.4, y: 26.5 }, width, (width * 427) / 640, 640);
  assert.ok(lens.zoom > 1 && lens.zoom * width <= 640);
  assert.equal(lens.zoom, 1.2);
});
