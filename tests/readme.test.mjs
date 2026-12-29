import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import site from "../config/site.json" with { type: "json" };
import { catalogueSlugs, updateCatalogue } from "../scripts/catalogue.mjs";
import { catalog, slugs } from "./catalog.mjs";

test("one catalogue switch enables all verified destinations and is reversible", () => {
  const { origin } = site;
  const offline = updateCatalogue(readFileSync("README.md", "utf8"), false);
  const live = updateCatalogue(offline, true);
  assert.equal(updateCatalogue(offline), live);
  assert.equal(updateCatalogue(live, false), offline);
  assert.ok(live.includes("[gallery]: " + origin + "/"));
  assert.ok(live.includes("[Live gallery][gallery]"));
  assert.equal(updateCatalogue(live, true), live);
  assert.ok(!offline.includes("](" + origin + "/"));
  assert.ok(live.includes("](" + origin + "/)"));
  for (const slug of slugs) {
    for (const path of ["templates/" + slug + "/", "portfolios/" + slug + "/", "downloads/" + slug + ".zip"]) {
      assert.equal(live.split("](" + origin + "/" + path + ")").length, 2, path);
    }
  }
});

test("README shows every starter once in the open catalogue with its own preview and source", () => {
  const readme = readFileSync("README.md", "utf8");
  assert.deepEqual(catalogueSlugs().sort(), [...slugs].sort());
  assert.equal(readme, updateCatalogue(readme), "Run node scripts/catalogue.mjs and commit README.md");
  const section = readme.split("<!-- catalogue:start -->")[1].split("<!-- catalogue:end -->")[0];
  assert.doesNotMatch(readme.slice(0, readme.indexOf(section)) + section, /<details\b/i);
  for (const { slug, name } of catalog) {
    assert.ok(section.includes("[" + name + "](templates/" + slug + "/)"), name);
    const image = "showcase/public/previews/" + slug + "-small.webp";
    assert.equal(section.split("](" + image + ")](docs/previews.md#").length, 2, slug);
    assert.ok(statSync(image).size > 0, image);
    assert.ok(statSync("templates/" + slug + "/README.md").size > 0, slug);
  }
});
