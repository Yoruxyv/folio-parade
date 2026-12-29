import assert from "node:assert/strict";
import { test } from "node:test";
import { localClip } from "../templates/dailies/src/scripts/seekable.ts";

const reel = "/demos/dailies/";
const media = /\/umbra\.(mp4|webm)$/;

async function settledTime(page) {
  await page.waitForFunction(() => {
    const video = document.querySelector("video");
    return video.readyState >= 2 && !video.seeking && video.paused;
  });
  return page.locator("video").evaluate((video) => video.currentTime);
}

async function selected(page, shot) {
  assert.equal(new URL(page.url()).hash, "#" + shot);
  assert.equal(await page.locator('nav a[aria-current="true"]').getAttribute("href"), "#" + shot);
  assert.equal(await page.locator("article:visible").getAttribute("id"), shot);
}

export function registerDailies(visit, checkPage) {
  test("Dailies leaves large reels native and cancels an unexpectedly large response", async t => {
    const source = { src: "https://example.test/reel.mp4", dataset: { bytes: "200000000" } };
    const video = { currentSrc: source.src, querySelectorAll: () => [source] };
    const signal = new AbortController().signal;
    let cancelled = false;
    const request = t.mock.method(globalThis, "fetch", async () => new Response(new ReadableStream({
      pull(controller) { controller.enqueue(new Uint8Array(1024 * 1024)); },
      cancel() { cancelled = true; },
    })));
    assert.equal(await localClip(video, signal), undefined);
    assert.equal(request.mock.callCount(), 0);
    source.dataset.bytes = "1234";
    assert.equal(await localClip(video, signal), undefined);
    assert.equal(cancelled, true);
  });

  test("Dailies cues a shot, reloads its fragment and follows a native scrub", async (t) => {
    const p = await visit(t, reel, 390);
    const response = p.waitForResponse(r => media.test(r.url()) && r.request().resourceType() === "media");
    await p.locator('a[href="#shot-sunrise"]').press("Enter");
    assert.equal((await response).status(), 206);
    assert.equal(await settledTime(p), 6);
    assert.match(await p.locator("video").evaluate(v => v.currentSrc), media);
    await selected(p, "shot-sunrise");
    await p.reload();
    assert.equal(await settledTime(p), 6);
    await selected(p, "shot-sunrise");
    await p.locator("video").evaluate((video) => { video.currentTime = 1; });
    assert.equal(await settledTime(p), 1);
    await selected(p, "shot-crossing");
    assert.equal(await p.getByRole("status").innerText(), "");
    await checkPage(p);
  });

  test("Dailies reuses one full-file response for rapid cues and releases it on exit", async (t) => {
    const p = await visit(t, reel, 320);
    const gate = Promise.withResolvers();
    t.after(() => gate.resolve());
    let requests = 0;
    await p.route(media, async (route) => {
      requests++;
      await gate.promise;
      const file = new URL(route.request().url()).pathname.split("/").pop();
      return route.fulfill({
        status: 200,
        contentType: file.endsWith(".webm") ? "video/webm" : "video/mp4",
        path: "templates/dailies/public/assets/" + file,
      });
    });
    const request = p.waitForRequest(media);
    await p.locator('a[href="#shot-crossing"]').press("Enter");
    assert.equal((await request).headers().range, "bytes=0-1");
    await p.locator('a[href="#shot-sunrise"]').press("Enter");
    await p.locator("#shot-sunrise:visible").waitFor();
    gate.resolve();
    assert.equal(await settledTime(p), 6);
    await selected(p, "shot-sunrise");
    const url = await p.locator("video").evaluate(v => v.currentSrc);
    assert.match(url, /^blob:/);
    await checkPage(p);
    await p.locator('a[href="#shot-crossing"]').press("Enter");
    await p.locator('[aria-current="true"][href="#shot-crossing"]').waitFor();
    assert.equal(await settledTime(p), 0);
    await selected(p, "shot-crossing");
    assert.equal(await p.getByRole("status").innerText(), "");
    await p.locator('a[href="#shot-sunrise"]').click();
    await p.locator("#shot-sunrise:visible").waitFor();
    assert.equal(await settledTime(p), 6);
    assert.equal(requests, 1);
    assert.equal(await p.evaluate(() => {
      let released;
      const revoke = URL.revokeObjectURL.bind(URL);
      URL.revokeObjectURL = value => { released = value; revoke(value); };
      window.dispatchEvent(new PageTransitionEvent("pagehide"));
      return released;
    }), url);
  });

  test("Dailies labels a cue beyond the edit as credits only and recovers", async t => {
    const p = await visit(t, reel);
    await p.locator("#shot-sunrise").evaluate(card => { card.dataset.end = "20"; });
    await p.locator('a[href="#shot-sunrise"]').click();
    await p.getByText(/credits only.*First light/).waitFor();
    await selected(p, "shot-sunrise");
    assert.equal(await p.locator("[data-breakdown]:visible").getAttribute("href"),
      new URL(reel + "breakdown/umbra/#shot-sunrise", p.url()).href);
    await p.locator('a[href="#shot-crossing"]').click();
    await p.locator('#shot-crossing:visible').waitFor();
    assert.equal(await settledTime(p), 0);
    assert.equal(await p.getByRole("status").innerText(), "");
  });

  test("Dailies shows the requested credits when a full-file response is undecodable", async t => {
    const p = await visit(t, reel);
    await p.route(media, r => r.fulfill({ status: 200, contentType: "video/webm", body: "bad edit" }));
    await p.locator('a[href="#shot-sunrise"]').click();
    await p.getByText(/Playback unavailable.*credits only/).waitFor();
    await selected(p, "shot-sunrise");
  });

  test("Dailies links failed media to the selected printable credits", async (t) => {
    const p = await visit(t, reel, 390);
    await p.route(media, (route) => route.abort("aborted"));
    await p.locator('a[href="#shot-sunrise"]').press("Enter");
    await p.getByText(/Playback unavailable/).waitFor();
    await selected(p, "shot-sunrise");
    await p.locator("[data-breakdown]").press("Enter");
    await p.waitForURL("**/breakdown/umbra/#shot-sunrise");
    await p.emulateMedia({ media: "print" });
    assert.match(await p.locator("main").innerText(), /Silent, 12 seconds/);
    assert.match(await p.locator("article:target").innerText(), /First light/);
    assert.equal(await p.locator("article:visible").count(), 2);
    await checkPage(p);
  });
}
