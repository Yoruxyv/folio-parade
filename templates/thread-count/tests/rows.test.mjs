import { test } from "node:test";
import assert from "node:assert/strict";
import { positions, weave } from "../src/weave.ts";
test("row identities survive reversed arrival", () => {
  const a = Array.from({ length: 12 }, (_, i) => 11 - i);
  assert.deepEqual(positions(a), a);
  assert.throws(() => positions(a.fill(1)));
  assert.equal(weave(4).length, 5);
});
