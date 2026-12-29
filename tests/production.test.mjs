import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import site from "../config/site.json" with { type: "json" };

// Run the same preload as the production suite, isolated from the parent's build mode.
function settings(env) {
  return spawnSync(process.execPath, ["--import", "./scripts/production.mjs", "--eval", `
    const { SITE_URL, PUBLIC_REPOSITORY_URL, PUBLIC_SOURCE_LINKS } = process.env;
    console.log(JSON.stringify([SITE_URL, PUBLIC_REPOSITORY_URL, PUBLIC_SOURCE_LINKS]));
  `], { encoding: "utf8", env });
}

test("production defaults to the public site and can hide GitHub without changing canonicals", () => {
  for (const env of [{}, { PUBLIC_SOURCE_LINKS: "false" }]) {
    const result = settings(env);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), [site.origin, site.repository, env.PUBLIC_SOURCE_LINKS ?? "true"]);
  }
});

test("production rejects destination overrides and ambiguous source settings", () => {
  for (const env of [
    { SITE_URL: "https://other.example" },
    { SITE_URL: "" },
    { PUBLIC_REPOSITORY_URL: "https://github.com/example/fork" },
    { PUBLIC_SOURCE_LINKS: "yes" },
  ]) {
    const result = settings(env);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, new RegExp(Object.keys(env)[0]));
  }
});
