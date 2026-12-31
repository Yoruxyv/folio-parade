import assert from "node:assert/strict";
import test from "node:test";
import { searchAliases, styles } from "../showcase/src/discovery.ts";
import { createSearch } from "../showcase/src/search.ts";
import { catalog } from "./catalog.mjs";

const entries = catalog.map(({ slug, title, focus, category, audience }) => ({
  slug, groups: [],
  terms: [title, focus, searchAliases[slug]].join(" "),
  text: [audience, category, styles[slug]].join(" "),
}));
const search = createSearch(entries, new Map());
const results = query => search(query).map(item => item.slug);

test("every template name leads to its own result and clearing restores catalogue order", () => {
  for (const { slug, name } of catalog) assert.equal(results(name)[0], slug, name);
  assert.deepEqual(search("  "), entries);
  assert.deepEqual(results("zzzzzzzz"), []);
});

test("search finds professions and tasks without knowing starter names", () => {
  for (const [slug, terms] of Object.entries({
    looseleaf: ["student", "résumé", "CV", "developer", "programmer"],
    bitfield: ["software engineer", "backend"],
    "last-train-home": ["frontend"],
    upstream: ["GitHub", "open source"],
    daymark: ["designer", "product"],
    "jam-parade": ["artist"],
    northfall: ["photographer"],
    sill: ["architect"],
    "second-edition": ["writer"],
    estuary: ["researcher", "academic"],
    "half-past": ["café", "restaurant", "bakery", "cafe menu"],
    callout: ["business"],
    "in-scope": ["freelancer"],
    "press-start-here": ["indie game"],
    "one-person-club": ["anime"],
    gutter: ["comic", "manga"],
    aftertalk: ["event"],
    "load-in": ["music", "musician"],
    sidecar: ["blog", "RSS"],
  })) {
    for (const term of terms) assert.ok(results(term).includes(slug), term);
  }
  assert.equal(results("GitHub")[0], "upstream");
  assert.deepEqual(results("CLI"), ["first-run"]);
  assert.deepEqual(results("software download"), ["right-build"]);
  assert.deepEqual(results("game developer"), ["press-start-here"]);
});

test("search folds accents, compounds and plurals and tolerates unambiguous typing errors", () => {
  for (const [variant, term] of [
    ["RESUME", "résumé"], ["Cafe\u0301s", "cafe"], ["front-end", "frontend"], ["back end", "backend"],
    ["open-source", "open source"], ["indie games", "indie game"], ["businesses", "business"],
    ["bakeries", "bakery"], ["software engineers", "software engineer"], ["photograper", "photographer"],
    ["restuarant", "restaurant"], ["designers", "designer"],
  ]) assert.deepEqual(results(variant), results(term), variant);
  assert.deepEqual(results("pocket bor"), ["pocket-borough"]);
});

test("a filter narrows matching words and categories without broadening an acronym", () => {
  const client = { slug: "client-work", groups: ["creative"], terms: "client portfolio", text: "" };
  const tool = { slug: "tool", groups: ["software"], terms: "CLI", text: "" };
  const both = { slug: "both", groups: ["creative", "software"], terms: "creative coding", text: "" };
  const find = createSearch([client, tool, both], new Map([
    ["creative", "Creative portfolios"], ["software", "Software and developer tools"],
  ]));
  assert.deepEqual(find("cli", "creative"), []);
  assert.deepEqual(find("Creative portfolios", "software"), [both]);
  assert.deepEqual(find("software & developer tools"), [tool, both]);
  assert.deepEqual(find("client", "creative"), [client]);
});

test("owner constraints intersect with the subject and keep motion claims precise", () => {
  for (const [query, slug] of [
    ["I am a student with two projects", "looseleaf"],
    ["I have no screenshots", "daymark"],
    ["I maintain open-source tools", "upstream"],
    ["I want a backend portfolio", "bitfield"],
    ["I prefer minimal animation", "sidecar"],
    ["I want something easy to customize", "visiting-hours"],
    ["I have technical writing", "sidecar"],
    ["I have one substantial project", "key-travel"],
  ]) assert.ok(results(query).includes(slug), query);
  assert.deepEqual(results("deploy"), results(""));
  assert.deepEqual(results("no animation"), []);
  assert.deepEqual(results("backend no motion"), []);
  assert.ok(!results("no screenshots").includes("northfall"));
  assert.deepEqual(results("easy to maintain"), results("easy to customize"));
});
