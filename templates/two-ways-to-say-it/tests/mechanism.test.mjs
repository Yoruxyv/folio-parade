import test from "node:test";
import assert from "node:assert/strict";
import { readings, catalogue, splitName } from "../src/labels.ts";
import { portfolio } from "../src/data/portfolio.ts";
import { slatAngle, travel } from "../src/timing.ts";

const pair = {
  word: "Move",
  readings: [
    { label: "Move file", key: "file.move", context: "File action" },
    { label: "Move focus", key: "focus.move", context: "Keyboard action" },
  ],
};

test("A blank word or absent reading never invents a second meaning", () => {
  assert.equal(readings(), undefined);
  assert.equal(readings({ ...pair, word: "   " }), undefined);
  assert.equal(readings({ ...pair, readings: [pair.readings[0]] }), undefined);
});
test("Missing keys and labels stay unfinished", () => {
  const r = readings({ ...pair, readings: [{}, pair.readings[1]] });
  assert.equal(r.complete, false);
  assert.equal(r.readings[0].label, "Wording pending");
  assert.equal(r.readings[0].key, "Key pending");
  assert.equal(
    readings({ ...pair, readings: [pair.readings[0], pair.readings[0]] })
      .complete,
    false,
  );
  assert.equal(readings(pair).complete, true);
});
test("Wide text can use the full width", () => {
  const wide = structuredClone(pair);
  wide.readings[0].label = "Move to a different branch";
  assert.equal(readings(wide).stacked, true);
  assert.equal(readings(pair).stacked, false);
});
test("Article addresses stay unique and independent of order", () => {
  const sample = [{ id: "entry-a" }, { id: "entry-b" }];
  assert.deepEqual(
    catalogue(sample).map((v) => [v.id, v.number]),
    [
      ["entry-a", "01"],
      ["entry-b", "02"],
    ],
  );
  assert.throws(() => catalogue([sample[0], sample[0]]));
  for (const id of [
    "Upper case",
    "work",
    "rotor",
    "turn",
    "message-map",
    "examples",
  ])
    assert.throws(() => catalogue([{ id }]));
  assert.deepEqual(catalogue([]), []);
  assert.equal(catalogue(portfolio.work).length, portfolio.work.length);
});
test("Name layout accommodates one word, extra spaces and long surnames", () => {
  assert.deepEqual(splitName(" Jo "), ["Jo"]);
  assert.deepEqual(splitName("   Ellie   North  Cross"), [
    "Ellie",
    "North Cross",
  ]);
});
test("The nine hinged faces all rest flat and reset in reverse order", () => {
  for (let i = 0; i < 9; i++) {
    assert.equal(Math.abs(slatAngle(0, i)), 0);
    assert.equal(slatAngle(2.2, i), 180);
    assert.equal(slatAngle(2.2, i, true), -180);
    for (let j = 0; j < 250; j++)
      assert.equal(slatAngle(j / 100, i), -slatAngle(j / 100, 8 - i, true));
  }
  assert(slatAngle(0.8, 0) > 0 && slatAngle(0.8, 8) === 0);
  assert(travel(0.415) > 0 && travel(0.63) < 0);
  assert.equal(travel(2.2), 0);
});
