import assert from "node:assert/strict";
import { test } from "node:test";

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
  test("Dailies cues a shot, reloads its fragment and follows a native scrub", async (t) => {
    const p = await visit(t, reel, 390);
    const response = p.waitForResponse(media);
    await p.locator('a[href="#shot-sunrise"]').press("Enter");
    assert.equal((await response).status(), 206);
    assert.equal(await settledTime(p), 6);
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

  test("Dailies explains a failed cue on a full-file server and recovers", async (t) => {
    const p = await visit(t, reel, 320);
    // Serve the real file but ignore Range, as a basic static host can do.
    await p.route(media, (route) => {
      const file = new URL(route.request().url()).pathname.split("/").pop();
      return route.fulfill({
        status: 200,
        contentType: file.endsWith(".webm") ? "video/webm" : "video/mp4",
        path: "templates/dailies/public/assets/" + file,
      });
    });
    await p.locator('a[href="#shot-sunrise"]').click();
    const time = await settledTime(p);
    await selected(p, "shot-sunrise");
    // Some browsers can seek after buffering the entire response.
    if (time !== 6) {
      assert.match(await p.getByRole("status").innerText(), /credits only.*First light/);
      assert.equal(await p.locator("[data-breakdown]:visible").getAttribute("href"),
        new URL(reel + "breakdown/umbra/#shot-sunrise", p.url()).href);
    }
    await checkPage(p);
    await p.locator('a[href="#shot-crossing"]').press("Enter");
    await p.locator('[aria-current="true"][href="#shot-crossing"]').waitFor();
    assert.equal(await settledTime(p), 0);
    await selected(p, "shot-crossing");
    assert.equal(await p.getByRole("status").innerText(), "");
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
