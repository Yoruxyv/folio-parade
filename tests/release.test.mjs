import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { assemble } from "../scripts/release.mjs";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "folio build "));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

function render(directory, text) {
  mkdirSync(directory);
  writeFileSync(join(directory, "index.html"), text);
}

test("only a complete build replaces the previous release", async t => {
  const root = fixture(t);
  const dist = join(root, "dist");
  const read = () => readFileSync(join(dist, "index.html"), "utf8");
  const fail = next => {
    render(next, "partial");
    throw new Error("missing archive");
  };
  await assert.rejects(assemble(root, fail), /missing archive/);
  assert.equal(existsSync(dist), false);
  render(dist, "old");
  writeFileSync(join(dist, "obsolete"), "");
  await assert.rejects(assemble(root, fail), /missing archive/);
  assert.equal(read(), "old");
  await assemble(root, async next => {
    render(next, "new");
    await assert.rejects(assemble(root, fail), /in progress/);
    assert.equal(read(), "old");
  });
  assert.equal(read(), "new");
  assert.equal(existsSync(join(dist, "obsolete")), false);
  assert.equal(existsSync(join(root, ".collection-build")), false);
});

test("failure during promotion restores the old directory", async t => {
  const root = fixture(t);
  render(join(root, "dist"), "original");
  // Model a missing staged directory at rename time.
  await assert.rejects(assemble(root, () => {}), { code: "ENOENT" });
  assert.equal(readFileSync(join(root, "dist", "index.html"), "utf8"), "original");
});

test("interruption refuses promotion and releases the lock", async t => {
  const root = fixture(t);
  await assert.rejects(assemble(root, next => {
    render(next, "partial");
    process.emit("SIGINT");
  }), /interrupted/);
  assert.equal(existsSync(join(root, "dist")), false);
  await assemble(root, next => render(next, "complete"));
});

test("source checks distinguish ignored project files from installed package sources", t => {
  const root = fixture(t);
  execFileSync("git", ["init", "--quiet"], { cwd: root });
  const project = join(root, "templates", "demo");
  const dependency = join(project, "node_modules", "example", "src");
  mkdirSync(dependency, { recursive: true });
  writeFileSync(join(dependency, "index.ts"), "");
  writeFileSync(join(root, ".gitignore"), "node_modules/\n.env.local\n");
  const script = fileURLToPath(new URL("../scripts/collection.mjs", import.meta.url));
  const check = () => spawnSync(process.execPath, [script, "build"], {
    cwd: root, encoding: "utf8", env: { ...process.env, PUBLIC_REPOSITORY_URL: "", PUBLIC_SOURCE_REF: "" },
  });
  mkdirSync(join(root, "showcase"));
  mkdirSync(join(project, "public", "images"), { recursive: true });
  writeFileSync(join(project, "public", "images", ".env.local"), "");
  const result = check();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /templates\/demo\/public\/images\/\.env\.local/);
  assert.doesNotMatch(result.stderr, /example\/src\/index\.ts/);
});

test("parallel project checks settle both children and stop after a failed pair", t => {
  const root = fixture(t);
  for (const dir of ["showcase", "templates/a", "templates/b"]) mkdirSync(join(root, dir), { recursive: true });
  const npm = join(root, "stub.cjs");
  writeFileSync(npm, `
    const { writeFileSync } = require("node:fs");
    const { basename } = require("node:path");
    if (process.argv.slice(2).join(" ") !== "run check") process.exit(42);
    if (basename(process.cwd()) === "a") process.exit(7);
    setTimeout(() => writeFileSync("finished", ""), 100);
  `);
  const script = fileURLToPath(new URL("../scripts/collection.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [script, "check", "--parallel"], {
    cwd: root, env: { ...process.env, npm_execpath: npm }, encoding: "utf8",
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /templates\/a: npm run check failed \(7\)/);
  assert.ok(existsSync(join(root, "showcase", "finished")));
  assert.ok(!existsSync(join(root, "templates", "b", "finished")));
});
