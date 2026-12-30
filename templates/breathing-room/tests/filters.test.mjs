import test from "node:test";
import assert from "node:assert/strict";
import { matches, toggle } from "../src/intersect.ts";
import { portfolio } from "../src/data/portfolio.ts";
test("An intersection requires every skill", () => {
  const p = [{ skills: ["A"] }, { skills: ["A", "B"] }, { skills: ["B"] }];
  assert.deepEqual(matches(p, ["A"]), p.slice(0, 2));
  assert.deepEqual(matches(p, ["B", "A"]), [p[1]]);
  assert.equal(matches(p, ["B", "A", "C"]).length, 0);
  assert.deepEqual(matches(p, []), p);
  assert.deepEqual(matches([], ["C"]), []);
});
test("Removing a skill preserves the rest", () =>
  assert.deepEqual(toggle(toggle(["C"], "A"), "C"), ["A"]));
test("Each project has a unique link and known capabilities", () => {
  const ids = portfolio.projects.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of portfolio.projects) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    for (const s of p.skills) assert.ok(portfolio.skills.includes(s));
  }
});
