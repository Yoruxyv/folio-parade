import assert from "node:assert/strict";
import { test } from "node:test";

export function registerProjectReadingTests(visit, checkPage) {
  for (const slug of ["murmur", "photo-finish"]) {
    test(slug + " names home links with the visible signature", async t => {
      const p = await visit(t, "/demos/" + slug + "/");
      const links = p.locator("a.signature");
      assert.equal(await links.count(), slug === "murmur" ? 2 : 1);
      for (const width of [1440, 390]) {
        await p.setViewportSize({ width, height: 844 });
        for (const link of await links.all()) {
          const text = await link.evaluate(a => a.innerText.trim());
          const home = link.and(p.getByRole("link", { name: /home/i }));
          assert.equal(await home.count(), 1);
          if (text) assert.equal(await home.and(p.getByRole("link", { name: text })).count(), 1);
        }
      }
    });
  }

  test("Two Ways to Say It names the case link for the current scene", async t => {
    const p = await visit(t, "/demos/two-ways-to-say-it/", 390);
    const link = p.locator("#open-case");
    for (const scene of [0, 1, 2, 0]) {
      const text = (await link.innerText()).replace("↗", "").trim();
      assert.match(text, scene === 2 ? /^read /i : /^\d+ *\//);
      assert.equal(await link.and(p.getByRole("link", { name: text })).count(), 1);
      await p.locator("#turn").press("Enter");
    }
  });

  test("Daymark gives the decision and result before the two reading routes", async t => {
    const page = await visit(t, "/demos/daymark/", 320);
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      const project = page.locator(".stage article:visible");
      assert.deepEqual(await project.locator(".question:visible").allInnerTexts(), ["The decision"]);
      const outcome = project.locator(".takeaway");
      assert.match(await outcome.innerText(), /keep their progress/);
      const full = await project.locator(".direct").boundingBox();
      const result = await outcome.boundingBox();
      assert.ok(result.y + result.height <= full.y + 1);
      await project.locator("[data-open]").press("Enter");
      const preview = page.locator("dialog[open]");
      assert.equal(await preview.locator(".takeaway").count(), 0);
      assert.match(await preview.innerText(), /What broke/);
      await page.keyboard.press("Escape");
    }
  });

  test("Copy Night opens the selected case and returns focus without running the press", async t => {
    const page = await visit(t, "/demos/copy-night/", 360);
    await page.locator('.piece:visible [data-key][href="#offcut"]').press("Enter");
    const work = page.locator("#offcut");
    const notes = work.getByRole("link", { name: "Case notes for Offcut" });
    const make = work.locator(".make");
    assert.ok((await notes.boundingBox()).y < (await make.boundingBox()).y);
    await notes.press("Enter");
    const entry = page.locator("#case-offcut:focus");
    await entry.waitFor();
    assert.equal(await entry.locator("h3").textContent(), "Offcut");
    await entry.locator(".return").press("Enter");
    assert.ok(await work.locator("h2:focus").isVisible());
    assert.equal(await make.getAttribute("aria-expanded"), "false");
    await checkPage(page);
  });

  test("Screen Test labels the screenshot beside the phone tour controls", async t => {
    const page = await visit(t, "/demos/screen-test/", 320);
    const zoom = page.locator("figure.active [data-zoom]");
    assert.equal(await zoom.locator(".enlarge:visible").innerText(), "Enlarge screenshot");
    const label = await zoom.locator(".enlarge").boundingBox();
    const control = await page.locator('[aria-current="step"]').boundingBox();
    assert.ok(label.y + label.height <= control.y);
    assert.equal(await zoom.getAttribute("href"), await zoom.locator("img").getAttribute("src"));
  });

  test("Last Train Home introduces the project before its controls and credits it in the index", async t => {
    const page = await visit(t, "/demos/last-train-home/", 390);
    const href = await page.locator("[data-feature]").getAttribute("href");
    const credit = page.locator('a.project[href="' + href + '"]');
    assert.match(await credit.innerText(), /Design and development/);
    const purpose = page.locator(".purpose");
    assert.match(await purpose.innerText(), /walk across to the island/);
    assert.ok((await purpose.boundingBox()).y < (await page.locator(".switches").boundingBox()).y);
    assert.equal(await page.getByText(await purpose.innerText(), { exact: true }).count(), 1);
    await checkPage(page);
  });
  test("Replay needs a prior handoff and returns focus in reduced motion", async t => {
    const p = await visit(t, "/demos/hand-to-hand/", 390, "reduce");
    assert.ok(await p.locator("#restart").isHidden());
    await p.locator("#exchange").press("Enter");
    await p.locator("#restart").press("Enter");
    assert.ok(await p.locator("#restart").isHidden());
    assert.equal(await p.evaluate(() => document.activeElement.id), "exchange");
  });
}
