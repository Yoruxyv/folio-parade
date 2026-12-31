import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium, firefox, webkit } from "playwright";
import { serve } from "../showcase/preview.mjs";

const engine = process.env.FOLIO_BROWSER ?? "chromium";
let browser, server;
before(async () => {
  const type = { chromium, firefox, webkit }[engine];
  assert.ok(type?.launch, "Choose chromium, firefox or webkit for FOLIO_BROWSER");
  browser = await type.launch({ executablePath: type === chromium ? process.env.CHROMIUM_PATH : undefined });
  server = await serve();
});
after(() => Promise.all([browser?.close(), server?.close()]));

async function open(t, path, width, javaScriptEnabled = true) {
  const page = await browser.newPage({
    viewport: { width, height: 844 }, reducedMotion: "reduce", javaScriptEnabled,
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", r => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(6000);
  await page.goto(server.origin + path);
  return page;
}

test(engine + " restores the named ZIP and unstretched mobile preview across category history", async t => {
  const page = await open(t, "/?template=first-run&view=mobile", 320);
  const category = page.getByRole("combobox", { name: "Filter by category" });
  await category.selectOption("local");
  await page.goBack();
  async function selection(slug, name) {
    const zip = page.getByRole("link", { name: "Download ZIP for " + name, exact: true });
    assert.equal(await zip.getAttribute("href"), "/downloads/" + slug + ".zip");
    const image = page.getByAltText(name + " phone website screenshot", { exact: true });
    await image.scrollIntoViewIfNeeded();
    const result = await image.evaluate(async el => {
      await el.decode();
      const { width, height } = el.getBoundingClientRect();
      return { width, height, src: new URL(el.currentSrc).pathname };
    });
    assert.ok(result.src.startsWith("/previews/" + slug + "-mobile"), result.src);
    assert.equal(result.width, 280);
    // Responsive image candidates and CSS layout each round to pixel boundaries.
    assert.ok(Math.abs(result.height - result.width * 844 / 390) <= 1, JSON.stringify(result));
  }
  await selection("first-run", "First Run");
  await page.goForward();
  await selection("half-past", "Half Past");
});

test(engine + " opens a chosen preview once and restores the picker and width through history", async t => {
  const page = await open(t, "/templates/looseleaf/", 1440);
  const picker = page.getByRole("combobox", { name: "Choose a template" });
  await page.getByRole("button", { name: "Mobile" }).press("Enter");
  await picker.press("ArrowDown");
  assert.equal(await page.locator("[data-active]").innerText(), "Daymark");
  assert.equal(await page.locator("iframe").getAttribute("src"), "/demos/looseleaf/");
  await picker.press("Enter");
  await page.waitForURL(url => url.pathname === "/templates/daymark/");
  assert.ok(await picker.evaluate(el => el === document.activeElement &&
    getComputedStyle(el).outlineStyle !== "none" && parseFloat(getComputedStyle(el).outlineWidth) > 0));
  async function checkPreview(slug) {
    const selected = page.locator('#previews [aria-selected="true"]');
    assert.equal(await selected.getAttribute("formaction"), "/templates/" + slug + "/");
    assert.equal(await picker.innerText(), await selected.textContent());
    assert.equal(await picker.getAttribute("aria-expanded"), "false");
    assert.equal(await page.locator("iframe").getAttribute("src"), "/demos/" + slug + "/");
    assert.equal(await page.locator(".download").getAttribute("href"), "/downloads/" + slug + ".zip");
    assert.ok(await page.getByRole("button", { name: "Mobile", pressed: true }).isVisible());
    assert.equal(await page.evaluate(() => document.querySelector("iframe").contentWindow.innerWidth), 390);
  }
  await checkPreview("daymark");
  await page.goBack();
  await checkPreview("looseleaf");
  await page.goForward();
  await checkPreview("daymark");
});

test(engine + " keeps keyboard focus visible and loads only the selected Noctilume sketch", async t => {
  const page = await open(t, "/demos/noctilume/", 1366);
  await page.evaluate(() => document.fonts.ready);
  const nav = page.getByRole("navigation", { name: "Select a study" });
  await nav.getByRole("button", { name: /Afterglow/ }).press("ArrowRight");
  const button = nav.getByRole("button", { name: /Undertow/, pressed: true });
  assert.ok(await button.evaluate(el => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const outline = parseFloat(style.outlineWidth);
    const edge = outline + parseFloat(style.outlineOffset);
    // Chromium can report a nonzero width even when the outline style is none.
    return el.matches(":focus-visible") && style.outlineStyle !== "none" && outline > 0 &&
      style.outlineColor !== "rgba(0, 0, 0, 0)" && rect.top >= edge &&
      rect.bottom + edge <= innerHeight && rect.left >= edge && rect.right + edge <= innerWidth;
  }), "Focused study and outline must stay inside the viewport");
  assert.equal(await page.locator("iframe[src]").count(), 1);
  const sketch = page.frameLocator("article:visible iframe");
  await sketch.getByRole("heading", { name: "Undertow" }).waitFor();
  assert.ok(await sketch.getByRole("button", { name: "Play" }).isVisible());
  const fold = sketch.getByRole("slider", { name: "Fold" });
  await fold.press("End");
  assert.equal(await fold.inputValue(), "100");
  assert.equal(await sketch.locator('output[for="fold"]').innerText(), "100");
  const info = page.getByRole("button", { name: /Studio info/ });
  await info.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Studio info" });
  await dialog.waitFor();
  assert.ok(await dialog.evaluate(el => el.contains(document.activeElement)));
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert.ok(await info.evaluate(el => el === document.activeElement));
});

test(engine + " prints the selected Half Past menu without JavaScript", async t => {
  const page = await open(t, "/demos/half-past/", 390, false);
  await page.getByRole("link", { name: "Supper" }).press("Enter");
  await page.waitForURL("**/brera/supper/");
  await page.emulateMedia({ media: "print" });
  assert.deepEqual(await page.locator(".service a:visible").allInnerTexts(), ["Supper"]);
  assert.match(await page.locator(".hours:visible").innerText(), /6 pm.*10 pm/);
  const dish = page.locator(".dish:visible").first();
  assert.match(await dish.locator("dt:visible").innerText(), /Bianca della casa/);
  assert.equal(await dish.locator("dd:visible").first().innerText(), "€14.00");
  assert.equal(await page.getByText("Butter croissant").count(), 0);
});
