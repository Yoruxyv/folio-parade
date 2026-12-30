import test from "node:test";
import assert from "node:assert/strict";
import { gait, stride, toeOff } from "../src/lib/gait.ts";

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6);

test("the supporting toe stays on the same moving ground mark throughout stance", () => {
  for (let i = 0; i <= 200; i++) {
    const p = (i * toeOff) / 200;
    const { toe } = gait(p).near;
    close(toe.x + p * stride, 253);
    close(toe.y, 0);
  }
});
test("leg lengths hold through a full stride with no clipping through the floor", () => {
  let previous = gait(-0.001);
  for (let i = 0; i <= 1000; i++) {
    const body = gait(i / 1000);
    for (const key of ["near", "far"]) {
      const limb = body[key];
      close(distance(body.hip, limb.knee), 380);
      close(distance(limb.knee, limb.ankle), 355);
      assert.ok(limb.toe.y <= 1e-6);
      assert.ok(
        distance(limb.toe, previous[key].toe) < 7,
        "toe path remains continuous",
      );
    }
    assert.equal(body.near.contact && body.far.contact, false);
    previous = body;
  }
});
test("opposing limbs take turns and repeat after one cycle", () => {
  for (const phase of [-1.2, 0, 0.086, 0.44, 0.53, 0.935]) {
    const a = gait(phase),
      b = gait(phase + 0.5),
      c = gait(phase + 1);
    close(distance(a.near.toe, b.far.toe), 0);
    close(distance(a.near.toe, c.near.toe), 0);
    close(a.near.arm, b.far.arm);
  }
});
