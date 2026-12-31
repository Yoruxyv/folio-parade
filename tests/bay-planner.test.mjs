import test from "node:test";
import assert from "node:assert/strict";
import { planBays } from "../templates/parting-line/src/data/examples/buffer.ts";

test("The planner preserves walking order and fits a full device", () => {
  assert.equal(planBays([90, 80, 60], 200), "170 / 60");
  assert.equal(planBays([120, 80, 1], 200), "200 / 1");
  assert.equal(planBays([201], 200), "Split a bay first");
  assert.throws(() => planBays([-1], 200), /positive/);
});
