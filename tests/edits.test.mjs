import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { edits } from "../showcase/src/edits.ts";
import { notebookMark } from "../templates/looseleaf/src/branding.ts";
import { catalog, slugs } from "./catalog.mjs";

test("Looseleaf takes up to three complete initials unless the owner supplies a mark", () => {
  for (const [name, initials] of [
    ["Rafi Wira", "RW"], ["  RafiWira  ", "R"], ["Sol   Lian Cruz Vega", "SLC"],
    ["林海", "林"], ["𠮷野 玲", "𠮷玲"], ["E\u0301lodie Khan", "E\u0301K"],
  ]) {
    assert.deepEqual(notebookMark({ name }), { initials, showStar: true });
  }
  assert.deepEqual(notebookMark({ name: "Sol", initials: " ", showStar: false }), { initials: "S", showStar: false });
  assert.deepEqual(notebookMark({ name: "Sol", initials: " SR " }), { initials: "SR", showStar: true });
});

test("each starter has an editing guide and recommends a related template", () => {
  assert.deepEqual(Object.keys(edits).sort(), [...slugs].sort());
  const names = new Map(catalog.map(item => [item.slug, item.name]));
  for (const { slug, related } of catalog) {
    const edit = edits[slug];
    for (const key of ["needs", "media", "example", "extend", "style", "alternative"]) {
      assert.ok(edit[key]?.trim(), slug + " is missing " + key);
    }
    assert.ok(related.some(other => edit.alternative.includes(names.get(other))), slug + " alternative");
  }
});

test("guide paths and color variables point into the advertised starter", () => {
  for (const [slug, edit] of Object.entries(edits)) {
    const root = join("templates", slug);
    const paths = Object.values(edit).join(" ").match(/\b(?:src|public)\/[\w./-]*/g) ?? [];
    const styles = [];
    for (const raw of paths) {
      const path = raw.replace(/\.$/, "");
      const file = join(root, path);
      const info = statSync(file, { throwIfNoEntry: false });
      assert.ok(path.endsWith("/") ? info?.isDirectory() : info?.isFile(), file);
      if (path.endsWith(".css")) styles.push(readFileSync(file, "utf8"));
    }
    assert.ok(styles.length, slug + " needs a starting point for style changes");
    for (const property of edit.style.match(/--[\w-]+/g) ?? []) {
      assert.match(styles.join("\n"), new RegExp(property + "\\s*:"), slug + " " + property);
    }
  }
});

test("camelCase settings in the guides exist in the starter data or types", () => {
  for (const [slug, edit] of Object.entries(edits)) {
    const settings = new Set(Object.values(edit).join(" ").match(/\b[a-z]+[A-Z]\w*\b/g));
    if (!settings.size) continue;
    const root = join("templates", slug, "src");
    const source = readdirSync(root, { recursive: true })
      .filter(path => path.endsWith(".ts"))
      .map(path => readFileSync(join(root, path), "utf8"))
      .join("\n");
    for (const key of settings) {
      assert.match(source, new RegExp("\\b" + key + "\\??\\s*:"), slug + " " + key);
    }
  }
});
