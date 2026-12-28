import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync, readFileSync } from "node:fs";

export function registerTwenty(visit, checkPage) {
  test("catalogue numbers form an uninterrupted sequence", () => {
    const ids = readdirSync("templates", { withFileTypes: true })
      .filter((p) => p.isDirectory() && !p.name.startsWith("."))
      .map(
        (p) =>
          JSON.parse(
            readFileSync("templates/" + p.name + "/template.json", "utf8"),
          ).number,
      )
      .sort((a, b) => a - b);
    assert.deepEqual(
      ids,
      Array.from({ length: ids.length }, (_, i) => i + 1),
    );
  });
  test("Load-in keeps technical requirements and enquiry attached to the selected set", async (t) => {
    const p = await visit(t, "/demos/load-in/", 390);
    assert.equal(await p.locator(".runtime span").textContent(), "02 players");
    const disclaimer = p.getByRole("contentinfo").getByText(/Fictional act/);
    assert.ok(await disclaimer.isVisible());
    await p.locator("nav a").last().press("Enter");
    await p.waitForURL("**/quintet/");
    assert.equal(await p.locator(".runtime span").textContent(), "05 players");
    assert.ok(await disclaimer.isVisible());
    assert.match(
      decodeURIComponent(await p.locator(".ask").getAttribute("href")),
      /Full band/,
    );
    assert.match(await p.locator("audio").getAttribute("src"), /band.mp3/);
    await p.locator(".links a").last().click();
    await p.waitForURL("**/advance/quintet/");
    assert.match(await p.locator("main").textContent(), /05 players · Tenor sax/);
    assert.match(await p.locator("main").innerText(), /Eight input/);
    await checkPage(p);
  });
  test("Switchback separates a plan revision from the selected stop", async (t) => {
    const p = await visit(t, "/demos/switchback/");
    await p.locator(".pin").nth(1).click();
    await p.locator("#crossing .entry:visible").waitFor();
    await p.locator(".switch button").first().press("Enter");
    assert.match(await p.locator(".map").getAttribute("src"), /first.svg/);
    await p.goBack();
    await p.locator("#intake .entry:visible").waitFor();
    await checkPage(p);
  });
  test("Selvedge opens a construction label by URL and prints all labels", async (t) => {
    const p = await visit(t, "/demos/selvedge/ember/#edge", 390);
    await p.locator("#edge:visible").waitFor();
    await p.locator(".features a").last().click();
    await p.locator("#train:visible").waitFor();
    await p.goBack();
    await p.locator("#edge:visible").waitFor();
    await p.emulateMedia({ media: "print" });
    assert.equal(await p.locator("article:visible").count(), 3);
  });
  test("Footfall cancels blocked playback, restores silent context and stops on Escape", async (t) => {
    const p = await visit(t, "/demos/footfall/");
    await p.evaluate(() => {
      HTMLMediaElement.prototype.play = () =>
        Promise.reject(new DOMException("blocked", "NotAllowedError"));
    });
    await p.locator("article button").first().click();
    await p.getByText(/Unavailable/).waitFor();
    assert.equal(await p.locator("audio:visible").count(), 0);
    assert.ok(await p.getByRole("button", { name: "Play Gravel" }).isVisible());
    assert.ok(await p.locator("#take-gravel .source a").isVisible());
    await p.locator("article h2 a").last().click();
    await p.locator("#take-wood[data-active=yes]").waitFor();
    assert.equal(await p.locator("audio[src]").count(), 0);
    await p.locator("article button").last().click();
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("audio:visible").count(), 0);
  });
  test("Dailies keeps static credits when a movie fails", async (t) => {
    const p = await visit(t, "/demos/dailies/");
    await p.route(/umbra\.(mp4|webm)/, (r) => r.abort("aborted"));
    await p.locator("nav a").last().click();
    await p.locator("#shot-sunrise:visible").waitFor();
    await p.locator("header a").first().click();
    await p.waitForURL("**/breakdown/umbra/");
    assert.equal(await p.locator("article").count(), 2);
    await checkPage(p);
  });
  test("Witness Mark displays both results while updating one reference", async (t) => {
    const p = await visit(t, "/demos/witness-mark/");
    const old = await p.locator(".rule i").getAttribute("style");
    await p.locator(".row a").last().click();
    await p.locator('[data-view="run-b"]:visible').waitFor();
    assert.notEqual(await p.locator(".rule i").getAttribute("style"), old);
    assert.equal(await p.locator(".value:visible").count(), 2);
    await checkPage(p);
  });
  test("Gutter preserves folio four across mode and width changes", async (t) => {
    const p = await visit(t, "/demos/gutter/last-light/#page-4");
    await p.locator('.rail [aria-current="page"][href="#page-4"]').waitFor();
    assert.deepEqual(
      await p
        .locator("figure:visible")
        .evaluateAll((figs) => figs.map((f) => f.id)),
      ["page-3", "page-4"],
    );
    await p.locator(".tools button").press("Enter");
    assert.equal(await p.locator("figure:visible").count(), 6);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.reload();
    await p.locator("#page-4 summary").press("Enter");
    await p.locator("#page-4 details[open]").waitFor();
    await checkPage(p);
  });
}
