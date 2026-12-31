import test from "node:test";
import assert from "node:assert/strict";
import { forEachSpan, cut } from "../src/optics.ts";
test("The projected solid fits the lit disc across the full range", () => {
  for (let i = 0; i <= 360; i++) {
    const t = i / 360;
    const offset = 79 * Math.sin(Math.PI * t) + 10 * t;
    forEachSpan(t, (left, right, z) => {
      if (!(
        left <= right &&
        Math.hypot(left * 2.59 + offset, z * 2.59) < 360 &&
        Math.hypot(right * 2.59 + offset, z * 2.59) < 360
      ))
        assert.fail("Unlit or invalid interval at " + i / 4 + " degrees");
    });
  }
});
test("All metal leaves stay within their rotating insert", () => {
  for (let i = 0; i < 30; i++)
    for (const polygon of cut(58 - i * 4))
      for (const [x, y] of polygon) assert(Math.hypot(x, y) * 1.94 < 300);
});
