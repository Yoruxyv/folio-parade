import test from "node:test";
import assert from "node:assert/strict";
import { forEachSpan, sections, cut } from "../src/optics.ts";

function cover(t) {
  const rows = Array.from({ length: 240 }, () => []);
  forEachSpan(t, (l, r, z) => {
    rows[(z + 60) * 2].push([l, r]);
  });
  return (x, z) =>
    rows[Math.floor((z + 60) * 2)].some(([l, r]) => l <= x && r >= x);
}
test("Two separated printed slips, then a negative keyhole, then a tooth and a ring", () => {
  const [first, middle, last] = [0, 0.5, 1].map(cover);
  assert.ok(first(-47, 0) && !first(0, 0) && first(41, 0));
  assert.ok(!first(-38, -22) && !first(30, -11));
  const cx = -43 / Math.SQRT2;
  assert.ok(!middle(cx, -12) && !middle(cx, 30));
  assert.ok(middle(cx - 24, -12) && middle(cx + 24, -12) && middle(cx, 42));
  assert.ok(
    !last(-52, 0) &&
      last(-97, 0) &&
      last(95, 32) &&
      last(59, 30) &&
      !last(77, 32),
  );
});
test("The engraved cartridge and the screen use the same diagonal cut at every elevation", () => {
  sections.forEach((polygons, i) =>
    assert.deepEqual(polygons, cut((i + 0.5) / 2 - 60)),
  );
  for (let degree = 0; degree <= 90; degree++) {
    let spans = 0;
    forEachSpan(degree / 90, (l, r, z) => {
      assert.ok(Number.isFinite(l + r) && l <= r);
      // The offset recentres the diagonal, just as in the bench.
      const offset =
        (79 * Math.sin((degree * Math.PI) / 90) + (10 * degree) / 90) / 2.59;
      for (const x of [l, r]) assert.ok(Math.hypot(x + offset, z) < 360 / 2.59);
      spans++;
    });
    assert.ok(spans > sections.length);
  }
});
