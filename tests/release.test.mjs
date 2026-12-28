import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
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
