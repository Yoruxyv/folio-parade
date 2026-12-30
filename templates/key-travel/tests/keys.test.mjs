import { test } from "node:test";
import assert from "node:assert/strict";
import { move } from "../src/move.ts";
test("arrows wrap, tab remains native", () => {
  assert.equal(move("ArrowLeft", 0, 3), 2);
  assert.equal(move("ArrowRight", 2, 3), 0);
  assert.equal(move("Tab", 1, 3), 1);
  assert.equal(move("End", 0, 1), 0);
  assert.equal(move("Home", 0, 0), -1);
});
