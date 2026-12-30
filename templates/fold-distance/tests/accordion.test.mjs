import test from "node:test";
import assert from "node:assert/strict";
import { comparable, panels, chain } from "../src/plan.ts";
import { portfolio } from "../src/data/portfolio.ts";
test("Undated and unmatched observations remain archive only", () => {
  assert.deepEqual(
    comparable([
      { topic: "A" },
      { topic: "A", year: 2019 },
      { topic: "B", year: 2023 },
    ]),
    [],
  );
});
test("All hinges meet at the same xyz throughout travel", () => {
  for (const n of [2, 3, 4, 5, 6])
    for (const t of [0, 0.15, 0.5, 0.9, 1]) {
      const { pieces } = chain(n, 0, n - 1, t);
      for (let j = 1; j < pieces.length; j++) {
        const a = pieces[j - 1],
          b = pieces[j];
        assert.ok(
          Math.abs(a.x + a.length * Math.cos((a.theta * Math.PI) / 180) - b.x) <
            0.00001,
        );
        assert.ok(
          Math.abs(a.z - a.length * Math.sin((a.theta * Math.PI) / 180) - b.z) <
            0.00001,
        );
        assert.equal(a.start + a.length, b.start);
      }
      assert.equal(pieces.at(-1).start, n - 1);
    }
});
test("A long shelf keeps the actual endpoints in the preview", () => {
  const out = panels(80, 12, 46);
  assert.ok(out.includes(12) && out.includes(46));
  assert.equal(out.length, 6);
});
test("Identifiers are valid and unique", () => {
  const ids = portfolio.entries.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});
