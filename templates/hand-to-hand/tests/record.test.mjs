import assert from "node:assert/strict";
import test from "node:test";
import { feature, handoff, teeth } from "../src/record.ts";
import { pose } from "../src/gestures.ts";

const credit = (person) => ({
  id: person,
  person,
  role: "Contributor",
  date: "May",
  action: "Wrote the example.",
});
const project = (id) => ({
  id,
  name: "Quick check",
  work: "Testing",
  item: "An edge case",
  trade: "One fixture",
  decision: "Use a fixed seed.",
});
const example = (credit) => ({
  credit,
  headline: "Try it",
  emphasis: "again.",
  tone: "sent",
  seal: "REVIEW",
  caption: "The first try",
  explanation: "I wrote a report.",
});

test("The featured project follows its ID or the first available record", () => {
  const projects = [project("alpha"), project("beta")];
  assert.equal(feature({ projects, featured: "beta" }), projects[1]);
  assert.equal(feature({ projects, featured: "removed" }), projects[0]);
  assert.equal(feature({ projects: [] }), undefined);
});
test("Reject conflicting or unusable fragments before a build", () => {
  assert.throws(() =>
    feature({ projects: [project("duplicate"), project("duplicate")] }),
  );
  assert.throws(() => feature({ projects: [project("bad id")] }));
});
test("A single transfer can tell a complete story without inventing a return", () => {
  const work = {
    ...project("field"),
    credits: [credit("Ash"), credit("Terry")],
    story: [example("Ash"), example("Terry")],
  };
  assert.deepEqual(
    handoff(work).map((stage) => stage.actor),
    ["Ash", "Terry"],
  );
  assert.equal(handoff({ ...work, story: [example("Ash")] }).length, 0);
});
test("Unresolved, unordered or missing credits leave a static case intact", () => {
  const work = {
    ...project("field"),
    credits: [credit("Ash"), credit("Terry")],
  };
  for (const sequence of [
    ["Ash", "Missing"],
    ["Terry", "Ash"],
    ["Ash", "Ash"],
  ])
    assert.deepEqual(handoff({ ...work, story: sequence.map(example) }), []);
  assert.deepEqual(
    handoff({
      ...work,
      credits: [credit("Ash"), credit("Ash"), credit("Terry")],
      story: [example("Ash"), example("Terry")],
    }),
    [],
  );
  assert.deepEqual(handoff(), []);
  assert.deepEqual(handoff(project("archive")), []);
});
test("Gesture endpoints put the seal in its respective grip", () => {
  const left = pose(0),
    right = pose(1);
  assert.deepEqual(left.seal.slice(0, 2), [993, 357]);
  assert.deepEqual(right.seal.slice(0, 2), [1324, 428]);
  assert.deepEqual(pose(-1), left);
  assert.deepEqual(pose(2), right);
  assert.equal(teeth(16).split(" ").length, 32);
});
test("Both grips meet at the shared registration mark", () => {
  const { sender, recipient, seal } = pose(0.46);
  for (let i = 0; i < 2; i++) {
    assert.equal(sender[i] + [993, 357][i], seal[i]);
    assert.equal(recipient[i] + [1324, 428][i], seal[i]);
  }
});
test("Forward, interrupted and reverse motion sample the same bounded path", () => {
  let old = pose(0);
  for (let i = 0; i <= 1000; i++) {
    const t = i / 1000;
    const state = pose(t);
    assert(Object.values(state).flat().every(Number.isFinite));
    assert(Math.abs(state.seal[0] - old.seal[0]) < 4);
    assert(Math.abs(state.seal[1] - old.seal[1]) < 4);
    assert(Math.abs(state.seal[0] - pose(1 - (1 - t)).seal[0]) < 0.001);
    assert(state.seal[0] > 880 && state.seal[0] < 1450);
    old = state;
  }
});
