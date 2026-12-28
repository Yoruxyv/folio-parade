import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

export function registerOwnerBoundaries(build, visit) {
  test("First Run rejects a missing duplicate example before publishing a command guide", async t => {
    await assert.rejects(build(t, "first-run", false, dir => {
      appendFileSync(join(dir, "src/data/examples.ts"), "\ndelete releases[0].cases.duplicate;");
    }), /Missing text in [\w-]+\.duplicate\.label/);
  });

  test("Press Start Here rejects an empty screenshot list in the downloaded game", async t => {
    await assert.rejects(build(t, "press-start-here", false, dir => {
      appendFileSync(join(dir, "src/profile.ts"), "\nprofile.shots = [];");
    }), /Each game needs at least one captioned image and an alternative description/);
  });

  test("Sidecar rejects a journal address missing its final slash", async t => {
    await assert.rejects(build(t, "sidecar", false, dir => {
      appendFileSync(join(dir, "src/data/profile.ts"), '\nprofile.site = "https://example.org/field/notes";');
    }), /Use an absolute HTTPS directory ending in \//);
  });

  test("Sidecar keeps the owner's subdirectory in feed URLs and offline copy data", async t => {
    const site = "https://example.org/field/notes/";
    const dist = await build(t, "sidecar", false, dir => {
      appendFileSync(join(dir, "src/data/profile.ts"), "\nprofile.site = " + JSON.stringify(site) + ";");
    });
    const page = await visit(t, dist);
    const { channel, self, entries, notes } = await page.evaluate(async () => {
      const feed = await fetch(document.querySelector('link[rel="alternate"]').href);
      const xml = new DOMParser().parseFromString(await feed.text(), "application/xml");
      return {
        channel: xml.querySelector("channel > link").textContent,
        self: xml.getElementsByTagNameNS("http://www.w3.org/2005/Atom", "link")[0].getAttribute("href"),
        entries: [...xml.querySelectorAll("item")].map(item =>
          ["link", "guid"].map(field => item.querySelector(field).textContent)),
        notes: [...document.querySelectorAll("article")].map(note =>
          [note.id, note.querySelector("button[data-url]").dataset.url]),
      };
    });
    assert.equal(channel, site);
    assert.equal(self, site + "rss.xml");
    assert.ok(notes.length > 0);
    const urls = notes.map(([id]) => site + "#" + id);
    assert.deepEqual(entries, urls.map(url => [url, url]));
    assert.deepEqual(notes.map(([, url]) => url), urls);
  });
}
