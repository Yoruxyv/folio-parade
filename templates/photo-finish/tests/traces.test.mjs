import test from "node:test";
import assert from "node:assert/strict";
import { align, clock, readingAt, splitText } from "../src/lib/traces.ts";
import { model } from "../src/data/training.ts";
import { portfolio } from "../src/data/portfolio.ts";

test("synthetic event model compares simultaneous observations and stops at two different finishes", () => {
  const pair = model(5, "Sample");
  const m = align(pair);
  assert.equal(pair.synthetic, true);
  assert.equal(m.available, true);
  assert.equal(m.finishA, 2400);
  assert.equal(m.finishB, 1200);
  assert.deepEqual(m.rows[m.first - 1], { at: 400, a: 2000, b: 2000 });
  assert.deepEqual(m.rows[m.first], { at: 405, a: 2020, b: 2050 });
  assert.equal(
    splitText(m, "rows"),
    "At 0.405 s, A had 2,020 rows and B had 2,050.",
  );
  assert.deepEqual(m.rows.at(-1), { at: 2400, a: 10000, b: null });
  assert.equal(clock(5), "0.005 s");
});
test("a revised implementation can finish slower or tie", () => {
  const slow = align(model(15, "Slow"));
  assert.equal(slow.finishA, 2400);
  assert.equal(slow.finishB, 2800);
  const tie = align(model(12.5, "Equal"));
  assert.equal(tie.finishA, tie.finishB);
  assert.ok(tie.first >= 0, "Equal finishes need not mean equal progress");
  const exact = model(5, "Same run");
  exact.b = structuredClone(exact.a);
  assert.equal(align(exact).first, -1);
});
test("only real timestamps are selectable, including irregular gaps", () => {
  const pair = model(5, "Gaps");
  pair.a.samples = [
    { at: 0, work: 0 },
    { at: 10, work: 10 },
    { at: 25, work: 30 },
    { at: 52, work: 10000 },
  ];
  pair.b.samples = [
    { at: 0, work: 0 },
    { at: 10, work: null },
    { at: 19, work: 20 },
    { at: 25, work: 40 },
    { at: 51, work: 10000 },
  ];
  const m = align(pair);
  assert.equal(m.available, true);
  assert.equal(m.first, 3);
  assert.deepEqual(m.rows.slice(1, 4), [
    { at: 10, a: 10, b: null },
    { at: 19, a: null, b: 20 },
    { at: 25, a: 30, b: 40 },
  ]);
  assert.deepEqual(
    [-1, 0, 10, 11, 18.4, 19, 24, 25, 51, 52, 99].map((n) =>
      readingAt(m.rows, n),
    ),
    [0, 0, 1, 1, 1, 2, 2, 3, 4, 5, 5],
  );
});
test("totals alone cannot authorize a race", () => {
  const pair = model(5, "Totals");
  for (const run of [pair.a, pair.b])
    run.samples = [run.samples[0], run.samples.at(-1)];
  const m = align(pair);
  assert.equal(m.available, false);
  assert.match(m.reason, /intermediate/);
  assert.equal(m.finishB, 1200);
});
test("refuses incompatible conditions, workloads or units", () => {
  for (const [field, value] of [
    ["task", "Sort"],
    ["unit", "pages"],
    ["setup", "New fixture"],
    ["total", 12000],
  ]) {
    const pair = model(5, "Invalid");
    pair.b[field] = value;
    const m = align(pair);
    assert.equal(m.available, false);
    assert.match(m.reason, /different/);
  }
});
test("refuses unbounded, incomplete and corrupted observations", () => {
  for (const change of [
    (run) => {
      run.samples.shift();
    },
    (run) => {
      run.samples.pop();
    },
    (run) => {
      run.samples[2].at = run.samples[1].at;
    },
    (run) => {
      run.samples[2].at = 9.5;
    },
    (run) => {
      run.samples[3].work = 1;
    },
    (run) => {
      run.samples[3].work = Infinity;
    },
    (run) => {
      run.samples.at(-1).work = 99999;
    },
    (run) => {
      run.samples = Array.from({ length: 5001 }, (_, at) => ({
        at,
        work: at === 5000 ? 10000 : at,
      }));
    },
  ]) {
    const pair = model(5, "Broken");
    change(pair.a);
    assert.equal(align(pair).available, false);
  }
});
test("portfolio contains only stable, unique project fragments, even when evidence is absent", () => {
  const names = new Set();
  for (const p of portfolio.work) {
    assert.match(p.id, /^[a-z0-9][a-z0-9-]*$/);
    assert.equal(names.has(p.id), false);
    names.add(p.id);
    for (const trace of p.comparisons ?? [])
      assert.equal(typeof trace.synthetic, "boolean");
  }
});
