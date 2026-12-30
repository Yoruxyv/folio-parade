import assert from "node:assert/strict";
import { test } from "node:test";

export function registerReadingAccessTests(visit, checkPage, makePage, checkResizedPage) {
  async function withMissingImage(t, slug, pattern) {
    const page = await makePage();
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    t.after(async () => {
      await page.close();
      assert.deepEqual(errors, []);
    });
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route(pattern, route => route.abort());
    await page.goto("/demos/" + slug + "/");
    return page;
  }

  test("Half Past uses the menu sign for a failed photo in either service", async t => {
    const p = await withMissingImage(t, "half-past", "**/*.webp");
    for (const scene of ["morning", "supper"]) {
      if (scene === "supper") await p.locator(".service a").last().press("Enter");
      const sign = p.locator(".letterpress");
      await sign.waitFor();
      await p.evaluate(() => document.fonts.ready);
      const stamp = await p.locator(".seal").boundingBox();
      const text = await sign.boundingBox();
      assert.ok(text.x + text.width < stamp.x, scene);
      assert.equal(await p.locator(".pastry img:visible, figcaption:visible").count(), 0);
      assert.ok(await p.locator(".dish dd").first().isVisible());
    }
  });

  test("Switchback shows the compared map and keeps the selected stop on short phones", async t => {
    const p = await visit(t, "/demos/switchback/", 360);
    await p.setViewportSize({ width: 360, height: 680 });
    await p.locator('.pin[href="#crossing"]').click();
    await p.locator("#crossing .entry").waitFor();
    for (const name of ["Before", "Revised"]) {
      await p.getByRole("button", { name }).click();
      await checkPage(p);
      const map = await p.locator(".map").boundingBox();
      assert.ok(map.y >= -1 && map.y + map.height <= 681, name);
      assert.equal(await p.locator('.pin[aria-current="location"]').getAttribute("href"), "#crossing");
    }
  });

  test("Switchback keeps route notes usable while a revision image is unavailable", async t => {
    const p = await withMissingImage(t, "switchback", "**/first.svg");
    await p.getByRole("button", { name: "Before" }).click();
    await p.locator(".toggle-pins").waitFor({ state: "hidden" });
    assert.equal(await p.locator(".pin:visible").count(), 0);
    await p.locator('h2 a[href="#crossing"]').press("Enter");
    await p.locator("#crossing .entry").waitFor();
    await p.getByRole("button", { name: "Revised" }).click();
    await p.locator('.pin[href="#crossing"][aria-current="location"]').waitFor();
    await checkPage(p);
  });

  test("Witness Mark keeps the new reading and its evidence in view on phones", async t => {
    const p = await visit(t, "/demos/witness-mark/", 360);
    await p.setViewportSize({ width: 360, height: 680 });
    await p.locator('.row a[href="#run-b"]').click();
    const evidence = p.locator('[data-view="run-b"] img');
    await evidence.waitFor();
    const value = await p.locator("#run-b .value").boundingBox();
    const image = await evidence.boundingBox();
    assert.ok(value.y >= 0 && value.y + value.height <= image.y);
    assert.ok(image.y + image.height <= 680);
  });

  test("Counterform describes glyph coverage before the proofs even at double text size", async t => {
    const p = await visit(t, "/demos/counterform/", 320);
    await p.addStyleTag({ content: ":root { font-size: 200% }" });
    const field = p.locator("#word");
    assert.match(await field.getAttribute("aria-describedby"), /\bcoverage\b/);
    const notice = p.locator("#coverage");
    assert.match(await notice.innerText(), /Latin.*fallback/s);
    for (const word of ["東京 図書館", "Café"]) {
      await field.fill(word);
      assert.deepEqual(await p.locator("[data-proof]").allTextContents(), Array(3).fill(word));
      await checkPage(p);
      const box = await notice.boundingBox();
      assert.ok(box.y + box.height <= (await p.locator("#proofs").boundingBox()).y);
    }
  });

  for (const slug of ["dailies", "press-start-here"]) {
    test(slug + " reflows at double text size on a narrow phone", async t => {
      const p = await visit(t, "/demos/" + slug + "/", 320);
      await p.setViewportSize({ width: 320, height: 700 });
      await p.addStyleTag({ content: ":root { font-size: 200% }" });
      // Let responsive screenshots settle after reflow before decoding every image.
      await checkResizedPage(p);
      if (slug === "press-start-here") {
        const wish = p.locator(".actions [data-wish]");
        assert.match(await wish.innerText(), /Save locally/i);
        await wish.press("Enter");
        assert.match(await wish.innerText(), /Remove local save/i);
        await checkPage(p);
      }
    });
  }

  test("Trestle restores keyboard focus at the chosen size and finish", async t => {
    const p = await visit(t, "/demos/trestle/", 360);
    for (const selector of [".sizes a", "a.finish"]) {
      const choice = p.locator(selector).last();
      const url = await choice.getAttribute("href");
      await choice.press("Enter");
      await p.waitForURL(new URL(url, p.url()).href);
      assert.ok(await choice.evaluate(el => el === document.activeElement));
    }
    await p.locator("[data-view=extended]").press("Enter");
    assert.match(p.url(), /190\/smoke\/\?view=extended$/);
    assert.match(new URL(await p.locator("a.cta").getAttribute("href")).searchParams.get("body"), /270/);
  });
}
