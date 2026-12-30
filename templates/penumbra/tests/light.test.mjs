import test from "node:test";
import assert from "node:assert/strict";
import { replay } from "../src/replay.ts";
import { project, key, slips } from "../src/optics.ts";
import { portfolio } from "../src/data/portfolio.ts";
test("The two-call exercise uses a single record", () => {
  assert.deepEqual(replay("repeat", "A01"), {
    created: "A01",
    retried: "A01",
    count: 1,
  });
});
test("The projection resolves through the same set of sections", () => {
  const stages = Array.from({ length: 21 }, (_, i) => project(i / 20));
  assert.equal(new Set(stages).size, 21);
  assert.equal(new Set(stages.map((s) => s.match(/M/g).length)).size, 1);
  assert.ok(stages.every((s) => !s.includes("NaN")));
  assert.equal(slips(-4).length, 3);
  assert.equal(key(0).length, 2);
  assert.equal(key(32).length, 3);
});
test("Stable identifiers and optional exhibit", () => {
  const ids = portfolio.incidents.map((i) => i.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
  if (portfolio.display) assert.ok(ids.includes(portfolio.display.id));
});
