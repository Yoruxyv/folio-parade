// Run from the starter root. Exercises only these two known demo scripts.
import { releases } from './data/examples.ts';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const cwd = mkdtempSync(resolve(tmpdir(), 'rowmark-'));
try {
  for (const release of releases) {
    assert(['rowmark-1.mjs', 'rowmark-2.mjs'].includes(release.binary));
    assert.equal(release.file, 'sales.csv');
    const file = resolve('public/assets', release.binary);
    assert.equal(release.install, 'node ' + release.binary + ' --version');
    assert.equal(spawnSync(process.execPath, [file, '--version'], {encoding:'utf8'}).stdout.trimEnd(), release.version);
    assert.equal(release.cases.duplicate.input.replace('net,net', 'net,tax'), release.cases.corrected.input);
    for (const item of Object.values(release.cases)) {
      const command = item.command ?? release.command;
      assert.equal(command, 'node ' + release.binary + ' ' + release.file);
      writeFileSync(resolve(cwd, release.file), item.input + '\n');
      const result = spawnSync(process.execPath, [file, release.file], { cwd, encoding:'utf8' });
      assert.equal(result.status, item.exit);
      assert.equal(result.stdout, item.exit ? '' : item.output + '\n');
      assert.equal(result.stderr, item.exit ? item.output + '\n' : '');
      console.log('Verified', release.version, item.label, result.status);
    }
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
