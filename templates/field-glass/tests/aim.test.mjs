import { test } from "node:test";
import assert from "node:assert/strict";
import { aim } from "../src/aim.ts";
test("the rim clears both edges and the enlarged point stays under the sight", () => {
  for (const x of [0, 5, 117, 214, 300]) {
    const { center, offset } = aim(x, 300, 56);
    assert.ok(center >= 56 && center <= 244);
    assert.equal(offset + x * 2.45, 56);
  }
});
