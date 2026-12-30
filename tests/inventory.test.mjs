import assert from "node:assert/strict";
import { test } from "node:test";
import { registered } from "../showcase/src/inventory.ts";
import { createSearch } from "../showcase/src/search.ts";
import { catalog } from "./catalog.mjs";

function inventory(size) {
  return Array.from({ length: size }, (_, index) => ({
    ...catalog[0], number: index + 1, name: "Fixture " + index, slug: "fixture-" + index,
    related: [], terms: index % 2 ? "compiler" : "lens", text: "field",
    groups: index % 2 ? ["software"] : ["research"],
  }));
}

// The chooser displays every match without slicing or pagination.
for (const size of [0, 1, 7, 8, 9, 40, 47, 50, 51, 100]) {
  test("all " + size + " registrations reach search and the correct filter", () => {
    const entries = inventory(size);
    const list = registered([...entries].reverse());
    const search = createSearch(list, new Map([["research", "Research"]]));
    assert.equal(list.length, size);
    assert.deepEqual(search(""), entries);
    assert.deepEqual(search("compiler"), entries.filter(x => x.terms === "compiler"));
    assert.equal(search("", "software").length, Math.floor(size / 2));
    assert.equal(search("research").length, Math.ceil(size / 2));
    assert.deepEqual(search("compiler", "research"), []);
    assert.deepEqual(search("missing"), []);
    if (size) assert.equal(search("").at(-1).number, size);
  });
}

test("reject incomplete registrations, duplicate identifiers and broken comparisons", () => {
  for (const invalid of [
    { slug: "fixture-0" }, { slug: "Bad/slug" }, { number: 1 }, { number: 3 },
    { number: 1.5 }, { name: "Fixture 0" }, { file: " " }, { focus: undefined },
    { related: ["fixture-1"] }, { related: ["gone"] }, { related: ["fixture-0", "fixture-0"] },
  ]) {
    const entries = inventory(2);
    Object.assign(entries[1], invalid);
    assert.throws(() => registered(entries));
  }
});

test("each registered starter corresponds to one numbered folder", () => {
  assert.deepEqual(registered(catalog), catalog);
});
