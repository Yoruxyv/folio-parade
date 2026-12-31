import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// A storefront and a print are addressable even when the enhanced view
// deliberately removes the native anchor. Check both halves of the route.
function route(page, hash) {
  const path = new URL(page.url()).pathname;
  const shop = /^#shop-([\w-]+)$/.exec(hash);
  if (path === "/demos/pocket-borough/" && shop) {
    const store = page.locator(`[data-shop="${shop[1]}"]`);
    const record = page.locator(`[data-current="${shop[1]}"]`);
    return { store, record, target: record };
  }
  const print = /^#([\w-]+)\/([\w-]+)$/.exec(hash);
  if (path === "/demos/one-person-club/" && print) {
    const store = page.locator(`[data-entry][data-slug="${print[1]}"]`);
    const record = page.locator(`[data-reading][data-id="${print[2]}"]`);
    return { store, record, target: store.locator("[data-note]:visible") };
  }
}

export async function validRoute(page, hash) {
  const view = route(page, hash);
  if (!view || await view.store.count() !== 1 || await view.record.count() !== 1) return false;
  const reading = await view.record.getAttribute("data-reading");
  return reading === null || Number(reading) < await view.store.locator("[data-note]").count();
}

export function routedTarget(page, hash) {
  return route(page, hash)?.target;
}

export function registerForty(visit, checkPage) {
  test("cold-open keeps the selected case after an ink change", async t => {
    const p = await visit(t, "/demos/cold-open/");
    await p.locator("[data-swap]:visible").press("Enter");
    assert.equal(await p.locator("[data-swap]:visible").getAttribute("aria-pressed"), "true");
    await p.locator('[data-project="railcut"]').press("Enter");
    assert.equal(new URL(p.url()).hash, "#work-railcut");
    assert.match(await p.locator("[data-case]:visible").innerText(), /read\s+railcut/i);
    await p.locator("[data-case]:visible").press("Enter");
    await p.waitForURL("**/work/railcut/");
    await checkPage(p);
  });

  test("pocket-borough lights the requested shop and opens its own case", async t => {
    const p = await visit(t, "/demos/pocket-borough/", 390);
    await p.locator("button[data-next]").press("Enter");
    await p.waitForURL("**/#shop-clover");
    await p.reload();
    await p.locator('[data-shop="clover"][aria-current="true"]').press("Enter");
    await p.waitForURL("**/work/clover/");
    await checkPage(p);
  });

  test("last-train-home keeps ink on cream paper if the texture is invalid or missing", async t => {
    const p = await visit(t, "/demos/last-train-home/", 390);
    const surface = () => p.locator(".pages").evaluate(el => {
      const { backgroundColor, color } = getComputedStyle(el);
      return [backgroundColor, color];
    });
    const paper = ["rgb(255, 247, 232)", "rgb(20, 50, 57)"];
    assert.deepEqual(await surface(), paper);
    for (const time of ["night", "day", "dusk"]) {
      await p.locator(`[data-time="${time}"]`).press("Enter");
      await p.locator(`[data-time="${time}"][aria-pressed="true"]`).waitFor();
      for (const dust of ["invalid-image", "none"]) {
        await p.locator(".pages").evaluate((el, v) => el.style.setProperty("--dust", v), dust);
        assert.deepEqual(await surface(), paper);
        assert.equal(await p.locator("#projects a.project:visible").count(), 3);
      }
    }
  });

  test("parting-line exposes the selected contribution and restores the assembly", async t => {
    const p = await visit(t, "/demos/parting-line/");
    for (const [name, value] of [["Show my part", "true"], ["Reassemble", "false"]]) {
      await p.getByRole("button", { name, exact: true }).press("Enter");
      assert.equal(await p.locator("[data-extract]:visible").getAttribute("aria-expanded"), value);
    }
  });

  test("copy-night produces the selected flyer as a PNG", async t => {
    const p = await visit(t, "/demos/copy-night/", 390);
    await p.locator("button.make:visible").press("Enter");
    const [download] = await Promise.all([p.waitForEvent("download"), p.locator(".save:visible").click()]);
    assert.equal(download.suggestedFilename(), "night-shift-flyer.png");
    assert.equal(readFileSync(await download.path()).subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  });

  test("press-start-here presents Slipjet, full-size stills and a separate press kit", async t => {
    const p = await visit(t, "/demos/press-start-here/");
    assert.ok(await p.locator('img[alt="Slipjet"]').count());
    const tile = p.locator('[data-pick="1"]');
    const full = await p.locator('.guide a[data-zoom="0"]').evaluate(link => link.href);
    await tile.locator("img").evaluate(img => img.decode());
    assert.notEqual(await tile.locator("img").evaluate(img => img.currentSrc), full);
    assert.ok(!await p.evaluate(url => performance.getEntriesByName(url).length, full));
    await tile.press("Enter");
    assert.equal(await tile.getAttribute("aria-pressed"), "true");
    await p.locator('.guide a[data-zoom="0"]').press("Enter");
    await p.locator("dialog[open] img").evaluate(img => img.decode());
    assert.equal(await p.locator("dialog[open] img").evaluate(img => img.currentSrc), full);
    await p.keyboard.press("Escape");
    await p.locator("dialog").waitFor({ state: "hidden" });
    await p.locator("a.kit").press("Enter");
    await p.waitForURL("**/press/");
    await checkPage(p);
  });

  test("double-bill reverses the recommendation and remembers the direction", async t => {
    const p = await visit(t, "/demos/double-bill/", 390);
    await p.locator("a.turn").press("Enter");
    await p.waitForURL("**/pairs/let-go/reverse/");
    await p.reload();
    await p.locator('[data-next="Kite Days"]').waitFor();
    await p.locator(".share").press("Enter");
    await p.locator("#share").waitFor();
    await p.keyboard.press("Escape");
    await p.goBack();
    await p.locator('[data-next="Sky Whale"]').waitFor();
  });

  test("visiting-hours offers a badge and the correct link back to its card", async t => {
    const p = await visit(t, "/demos/visiting-hours/", 390);
    assert.match(await p.locator("header p").innerText(), /I built Pot Log/);
    assert.match(await p.locator("nav a").first().getAttribute("href"), /topics\/gardening/);
    await p.locator("summary").press("Enter");
    const address = await p.locator("#item0").inputValue();
    const expected = process.env.SITE_URL
      ? new URL("/demos/visiting-hours/", process.env.SITE_URL).href : "https://hana.example/";
    assert.equal(address, expected);
    assert.ok((await p.locator("#item1").inputValue()).includes(expected + "button.svg"));
    assert.equal(await p.locator("a[download]").getAttribute("href"), "/demos/visiting-hours/button.svg");
  });

  test("low-water uncovers the previous version and retains a permanent route", async t => {
    const p = await visit(t, "/demos/low-water/");
    const toggle = p.locator("[data-toggle]");
    await toggle.press("Enter");
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    await p.locator("#record a:visible").press("Enter");
    await p.waitForURL("**/work/*/");
    await checkPage(p);
  });

  test("one-person-club changes the reading and lets a visitor turn the print", async t => {
    const p = await visit(t, "/demos/one-person-club/");
    await p.locator('[data-reading][data-id="astronomy"]').press("Enter");
    await p.waitForURL("**/#roof-map/astronomy");
    await p.locator('[data-id="astronomy"][aria-current="true"]').waitFor();
    await p.locator('[data-open="1"]').press("Enter");
    await p.locator('[data-entry="1"]').waitFor();
    await p.locator("[data-inspect]").press("Enter");
    await p.locator("dialog[open] [data-turn]").press("Enter");
    await p.locator("[data-verso]").waitFor();
    await p.keyboard.press("Escape");
    await p.locator("dialog").waitFor({ state: "hidden" });
    await checkPage(p);
  });
}
