import assert from "node:assert/strict";
import { test } from "node:test";
import { slugs } from "./catalog.mjs";
import { examples } from "../showcase/src/guide.ts";

function hasOutline(control) {
  return control.evaluate(el => {
    const style = getComputedStyle(el);
    return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0 &&
      style.outlineColor !== "rgba(0, 0, 0, 0)";
  });
}

export function registerShowcaseTests(newPage) {
  test("related guides pair each screenshot with its own text at phone and laptop widths", async t => {
    const p = await newPage({ javaScriptEnabled: false });
    t.after(() => p.close());
    await p.goto("/portfolios/bitfield/");
    for (const width of [320, 1280]) {
      await p.setViewportSize({ width, height: 720 });
      await p.evaluate(() => document.fonts.ready);
      const links = p.locator(".related > a");
      assert.ok(await links.count() > 0);
      for (const link of await links.all()) {
        const image = await link.locator("img").boundingBox();
        const text = await link.locator("span").boundingBox();
        assert.ok(image.x + image.width <= text.x && Math.abs(image.y - text.y) < 1,
          JSON.stringify({ width, image, text }));
        assert.ok(await link.locator("span").evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      }
    }
  });

  test("preview reserves the toolbar while the controls are loading", async t => {
    const p = await newPage({ viewport: { width: 768, height: 850 } });
    t.after(() => p.close());
    const pending = Promise.withResolvers();
    await p.route("**/_astro/*.js", route => pending.promise.then(() => route.continue()));
    await p.goto("/templates/looseleaf/?width=390", { waitUntil: "commit" });
    const frame = p.locator("iframe");
    await frame.waitFor();
    await p.evaluate(() => document.fonts.ready);
    const start = await frame.boundingBox();
    assert.ok(await p.locator("#picker").isHidden());
    assert.ok(await p.locator("summary").isVisible());
    assert.equal(await p.locator("#open").count(), 0);
    pending.resolve();
    await p.locator("#picker").waitFor();
    const end = await frame.boundingBox();
    assert.equal(end.y, start.y);
    assert.equal(start.width, 390);
    assert.equal(end.x, start.x);
  });

  for (const mode of ["disabled", "blocked"]) {
    test("preview switches by native form with scripts " + mode, async t => {
      const p = await newPage({ javaScriptEnabled: mode !== "disabled", viewport: { width: 320, height: 640 } });
      t.after(() => p.close());
      if (mode === "blocked") await p.route("**/_astro/*.js", route => route.abort());
      await p.goto("/templates/looseleaf/");
      assert.ok(await p.locator("#picker").isHidden());
      await p.locator("summary").press("Enter");
      const choices = p.locator(".choices button");
      assert.equal(await choices.count(), slugs.length);
      assert.ok(await choices.first().isDisabled());
      await choices.last().press("Enter");
      const slug = slugs.at(-1);
      await p.waitForURL(url => url.pathname === "/templates/" + slug + "/");
      assert.equal(await p.locator("iframe").getAttribute("src"), "/demos/" + slug + "/");
      assert.equal(await p.locator(".download").getAttribute("href"), "/downloads/" + slug + ".zip");
    });
  }

  test("preview focus follows the committing input and Gallery highlights only on hover", async t => {
    const p = await newPage({ reducedMotion: "reduce", colorScheme: "light" });
    t.after(() => p.close());
    await p.goto("/templates/looseleaf/");
    const picker = p.locator("#picker");
    const gallery = p.getByRole("link", { name: "Back to gallery" });
    const linkStyle = () => gallery.evaluate(el => {
      const style = getComputedStyle(el);
      return [style.color, style.textDecorationLine];
    });
    const resting = await linkStyle();
    assert.equal(resting[1], "none");
    await picker.click();
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    await p.waitForURL(url => url.pathname === "/templates/daymark/");
    await gallery.hover();
    const hover = await linkStyle();
    assert.notEqual(hover[0], resting[0]);
    assert.equal(hover[1], "underline");
    await p.mouse.move(600, 200);
    assert.deepEqual(await linkStyle(), resting);
    assert.ok(await hasOutline(picker));
    await p.keyboard.press("End");
    await p.keyboard.press("Escape");
    assert.equal(await picker.innerText(), "Daymark");
    assert.ok(await hasOutline(picker));

    // A click must also clear the previous keyboard selection's focus fragment.
    await p.keyboard.press("Space");
    await p.getByRole("option", { name: "Bitfield" }).click();
    await p.waitForURL(url => url.pathname === "/templates/bitfield/");
    assert.equal(await hasOutline(picker), false);
    assert.equal(new URL(p.url()).hash, "");
    assert.deepEqual(await linkStyle(), resting);
    assert.equal(await gallery.getAttribute("aria-current"), null);
    assert.equal(await picker.innerText(), "Bitfield");
    assert.equal(await p.locator("iframe").getAttribute("src"), "/demos/bitfield/");
    assert.equal(await p.locator(".download").getAttribute("href"), "/downloads/bitfield.zip");
    await p.goBack();
    assert.equal(await picker.innerText(), "Daymark");
    await p.goForward();
    assert.equal(await picker.innerText(), "Bitfield");
    assert.equal(await hasOutline(picker), false);
    assert.deepEqual(await linkStyle(), resting);
    await p.keyboard.press("Tab");
    assert.ok(await hasOutline(gallery));
    await p.keyboard.press("Tab");
    assert.ok(await hasOutline(picker));
  });

  test("a touch selection keeps the filtered gallery, theme and preview size", async t => {
    const p = await newPage({ hasTouch: true, viewport: { width: 390, height: 844 }, colorScheme: "light" });
    t.after(() => p.close());
    await p.goto("/?category=software&q=First+Run&view=mobile");
    await p.locator(".launch").tap();
    await p.waitForURL(url => url.pathname === "/templates/first-run/");
    await p.locator("#appearance").tap();
    await p.locator('[data-width="768"]').tap();
    await p.locator("#picker").tap();
    await p.getByRole("option", { name: "Daymark" }).tap();
    await p.waitForURL(url => url.pathname === "/templates/daymark/");
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(new URL(p.url()).searchParams.get("width"), "768");
    assert.equal(await hasOutline(p.locator("#picker")), false);
    await p.keyboard.press("Tab");
    assert.ok(await hasOutline(p.getByRole("link", { name: "Back to gallery" })));
    await p.getByRole("link", { name: "Back to gallery" }).tap();
    await p.waitForURL(url => url.pathname === "/");
    assert.equal(await p.locator("#query").inputValue(), "First Run");
    assert.equal(await p.locator("#category").inputValue(), "software");
    assert.equal(await p.locator("[data-view][aria-pressed=true]").getAttribute("data-view"), "mobile");
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
  });

  test("filtered links wait for the real results without showing the first template", async t => {
    const p = await newPage({ viewport: { width: 768, height: 1024 } });
    t.after(() => p.close());
    let pending = Promise.withResolvers();
    await p.route("**/_astro/*.js", route => pending.promise.then(() => route.continue()));
    await p.goto("/", { waitUntil: "commit" });
    await p.locator("#guides").waitFor({ state: "attached" });
    const total = await p.locator("#results").innerText();
    pending.resolve();
    await p.waitForLoadState();
    assert.equal(total, slugs.length + " templates");
    pending = Promise.withResolvers();
    await p.goto("/?category=software&q=Gutter", { waitUntil: "commit" });
    await p.locator("#guides").waitFor({ state: "attached" });
    const loading = await p.locator("#results").innerText();
    const stale = await p.locator(".zip").isVisible();
    pending.resolve();
    await p.locator(".empty").waitFor();
    assert.equal(await p.locator("#results").innerText(), "0 templates");
    assert.equal(stale, false);
    assert.match(loading, /loading/i);
    await p.locator("#category").selectOption("all");
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/gutter.zip");
  });

  test("preview names the current ZIP during exploration without moving its target", async t => {
    const p = await newPage({ viewport: { width: 320, height: 640 } });
    t.after(() => p.close());
    await p.goto("/templates/two-ways-to-say-it/");
    await p.evaluate(() => document.fonts.ready);
    const picker = p.locator("#picker");
    const download = p.locator(".download");
    assert.equal(await download.innerText(), "Download ZIP");
    const start = await download.boundingBox();
    await picker.press("Home");
    await p.keyboard.type("bit");
    assert.equal(await p.locator("[data-active]").innerText(), "Bitfield");
    // Wait for the filename font before comparing the final layout.
    await p.evaluate(() => document.fonts.ready);
    assert.match(await download.innerText(), /Two Ways to Say It/);
    assert.equal((await download.innerText()).replace(/\s+/g, " "), await download.getAttribute("aria-label"));
    assert.equal(await download.getAttribute("href"), "/downloads/two-ways-to-say-it.zip");
    assert.deepEqual(await download.boundingBox(), start);
    await p.keyboard.press("Escape");
    assert.equal(await picker.innerText(), "Two Ways to Say It");
    assert.doesNotMatch(await download.innerText(), /Two Ways to Say It/);
  });

  test("gallery screenshot controls keep their bounds when switching sizes", async t => {
    const p = await newPage({ viewport: { width: 1280, height: 720 } });
    t.after(() => p.close());
    await p.goto("/");
    await p.evaluate(() => document.fonts.ready);
    const bounds = () => p.locator("[data-view]").evaluateAll(buttons =>
      buttons.map(button => [button.offsetLeft, button.offsetWidth]));
    const start = await bounds();
    await p.locator('[data-view="mobile"]').press("Enter");
    assert.deepEqual(await bounds(), start);
  });

  test("the footer leads to privacy and licensing information and back to the gallery", async t => {
    const p = await newPage({ viewport: { width: 320, height: 640 }, colorScheme: "dark" });
    t.after(() => p.close());
    await p.goto("/portfolios/looseleaf/");
    await p.getByRole("link", { name: "Privacy" }).press("Enter");
    await p.waitForURL("**/about/#privacy");
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
    await p.getByRole("link", { name: "Usage and licenses" }).press("Enter");
    await p.waitForURL("**/about/#usage");
    assert.equal(await p.locator("#usage a").first().getAttribute("href"), "/license.txt");
    await p.getByRole("link", { name: "Browse all", exact: true }).press("Enter");
    await p.waitForURL("**/#choose");
    assert.equal(await p.locator("#guides li:visible").count(), slugs.length);
  });

  test("category keyboard browsing keeps unconfirmed choices out of the results", async t => {
    const p = await newPage({ viewport: { width: 768, height: 560 }, reducedMotion: "reduce" });
    t.after(() => p.close());
    await p.goto("/?category=software");
    const category = p.getByRole("combobox", { name: "Filter by category" });
    const original = p.url();
    await category.press("Space");
    await p.keyboard.press("End");
    if (await category.evaluate(el => getComputedStyle(el).appearance === "base-select")) {
      const last = await category.locator("option").last().boundingBox();
      assert.ok(last.x >= 0 && last.y >= 0 && last.x + last.width <= 768 && last.y + last.height <= 560);
    }
    await p.keyboard.press("Escape");
    assert.equal(p.url(), original);
    assert.equal(await category.inputValue(), "software");
    assert.ok(await category.evaluate(el => el === document.activeElement));
    await category.press("Space");
    await p.keyboard.press("End");
    await p.keyboard.press("Enter");
    assert.equal(await category.inputValue(), "events");
    assert.equal(await p.locator(".entry:visible").count(), 3);
    assert.equal(await p.locator("#results").innerText(), "3 templates");
    await p.goBack();
    assert.equal(await category.inputValue(), "software");
  });

  test("tapping a partially visible print reveals it without moving the page", async t => {
    const p = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    t.after(() => p.close());
    await p.goto("/");
    await p.evaluate(() => document.fonts.ready);
    const print = p.locator('[data-template="bitfield"]');
    const item = await print.boundingBox();
    const rail = await p.locator("#templates").boundingBox();
    const end = rail.x + rail.width;
    assert.ok(item.x < end && item.x + item.width > end);
    await p.touchscreen.tap(item.x + 12, item.y + 18);
    const active = await print.boundingBox();
    assert.ok(active.x >= rail.x - 1 && active.x + active.width <= end + 1);
    assert.equal(await print.getAttribute("aria-pressed"), "true");
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/bitfield.zip");
    assert.equal(await p.evaluate(() => scrollY), 0);
  });

  test("gallery keeps the focused print in view and searches every visible task label", async t => {
    const p = await newPage({ viewport: { width: 390, height: 844 } });
    t.after(() => p.close());
    await p.goto("/");
    const labels = await p.locator(".entry").evaluateAll(buttons =>
      buttons.map(el => [el.dataset.template, el.querySelector("span:last-of-type").textContent]));
    const query = p.locator("#query");
    await p.keyboard.press("Control+/");
    assert.ok(await query.evaluate(el => document.activeElement === el));
    for (const [slug, label] of labels) {
      await query.fill(label);
      assert.ok(await p.locator('[data-template="' + slug + '"]').isVisible(), label);
    }
    await query.clear();
    await p.locator("#category").selectOption("software");
    await query.fill("CLI");
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
    await p.locator(".search button").click();
    assert.ok(await query.evaluate(el => !el.value && el === document.activeElement));
    assert.equal(new URL(p.url()).searchParams.has("q"), false);
    assert.equal(await p.locator("#category").inputValue(), "software");
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
    await p.locator("#category").press("Tab");
    for (let i = 0; i < 3; i++) await p.keyboard.press("ArrowRight");
    assert.ok(await p.locator(".entry:focus").evaluate(el => {
      const item = el.getBoundingClientRect();
      const rail = el.parentElement.getBoundingClientRect();
      return item.left >= rail.left - 1 && item.right <= rail.right + 1;
    }));
  });

  test("gallery keeps the selected placeholder, ZIP and retry together across delayed images", async t => {
    const p = await newPage({ reducedMotion: "reduce" });
    t.after(() => p.close());
    let attempts = 0;
    const pending = Promise.withResolvers();
    await p.route("**/previews/gutter-*", route => {
      if (++attempts === 1) {
        return pending.promise.then(() => route.abort());
      }
      return route.continue();
    });
    await p.goto("/");
    const cover = p.locator(".cover:visible");
    const poster = () => cover.evaluate(el => getComputedStyle(el).backgroundImage);
    const first = await poster();
    const received = p.waitForRequest("**/previews/gutter-*");
    await p.locator('[data-template="gutter"]').click();
    await received;
    const gutter = await poster();
    assert.match(gutter, /data:image\/webp/);
    assert.notEqual(first, gutter);
    assert.match(await p.locator(".loading:visible").innerText(), /Gutter/);
    await p.locator('[data-template="trestle"]').click();
    pending.resolve();
    await p.locator("#gutter .failed").waitFor({ state: "attached" });
    assert.equal(await p.locator(".retry:visible").count(), 0);
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/trestle.zip");
    await p.locator('[data-template="gutter"]').click();
    assert.match(await p.locator(".retry:visible").innerText(), /screenshot/i);
    await p.locator(".retry:visible").press("Enter");
    await p.locator("#gutter .ready img").waitFor();
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/gutter.zip");
    assert.equal(attempts, 2);
  });

  test("the theme toggle follows system changes until an explicit choice, including legacy System", async t => {
    const p = await newPage({ colorScheme: "dark", reducedMotion: "reduce" });
    t.after(() => p.close());
    const theme = () => p.locator("html").getAttribute("data-theme");
    const toggle = p.locator("#appearance");
    await p.goto("/");
    assert.equal(await theme(), "dark");
    assert.equal(await toggle.getAttribute("title"), "Switch to light mode");
    await p.evaluate(() => localStorage.setItem("folio-appearance", "system"));
    await p.reload();
    await p.emulateMedia({ colorScheme: "light" });
    await p.locator('html[data-theme="light"]').waitFor();
    await p.getByRole("button", { name: "Switch to dark mode" }).press("Space");
    assert.equal(await theme(), "dark");
    assert.equal(await toggle.getAttribute("aria-label"), "Switch to light mode");
    assert.equal(await toggle.evaluate(el => el.getAnimations({ subtree: true }).length), 0);
    assert.equal(await p.evaluate(() => localStorage.getItem("folio-appearance")), "dark");
    await p.locator(".info").click();
    assert.equal(await theme(), "dark");
    await p.reload();
    assert.equal(await theme(), "dark");
    await p.getByRole("button", { name: "Switch to light mode" }).press("Enter");
    await p.emulateMedia({ colorScheme: "dark" });
    await p.goBack();
    assert.equal(await theme(), "light");
    await p.goForward();
    assert.equal(await theme(), "light");
  });

  test("a saved dark theme reaches the canvas before a direct guide loads its assets", async t => {
    const p = await newPage({ colorScheme: "light" });
    t.after(() => p.close());
    await p.addInitScript(() => localStorage.setItem("folio-appearance", "dark"));
    const held = Promise.withResolvers();
    await p.route("**/_astro/**", route => held.promise.then(() => route.continue()));
    await p.goto("/portfolios/trestle/", { waitUntil: "commit" });
    const root = p.locator("html");
    const background = el => getComputedStyle(el).backgroundColor;
    let initial;
    try {
      await p.waitForFunction(() => document.querySelector('meta[name="theme-color"]'));
      initial = await root.evaluate(background);
      assert.equal(await root.getAttribute("data-theme"), "dark");
      assert.equal(await root.evaluate(el => getComputedStyle(el).colorScheme), "dark");
      assert.equal(await root.evaluate(el => el.getAnimations().length), 0);
    } finally {
      held.resolve();
    }
    await p.waitForLoadState();
    assert.equal(initial, await p.locator("body").evaluate(background));
    assert.equal(await root.evaluate(el => el.getAnimations().length), 0);
  });

  test("rapid theme changes remain usable with storage blocked", async t => {
    const p = await newPage({ colorScheme: "light" });
    t.after(() => p.close());
    await p.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new Error("disabled"); } });
    });
    await p.goto("/404.html");
    const toggle = p.locator("#appearance");
    await toggle.press("Enter");
    for (let i = 0; i < 4; i++) await p.keyboard.press("Space");
    await p.waitForFunction(() => !document.documentElement.hasAttribute("data-switching"));
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await toggle.getAttribute("aria-label"), "Switch to light mode");
    assert.ok(await p.locator("#appearance:focus").count());
    await p.emulateMedia({ colorScheme: "dark" });
    await p.emulateMedia({ colorScheme: "light" });
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.deepEqual(await p.pageErrors(), []);
  });

  test("restoring a cached page keeps a theme that could not be saved", async t => {
    const p = await newPage({ colorScheme: "light", reducedMotion: "reduce" });
    t.after(() => p.close());
    await p.addInitScript(() => {
      localStorage.setItem("folio-appearance", "invalid");
      Storage.prototype.setItem = () => { throw new DOMException("Full", "QuotaExceededError"); };
    });
    await p.goto("/portfolios/sidecar/");
    await p.getByRole("button", { name: "Switch to dark mode" }).click();
    // Exercise the restore handler even when the browser disables its back-forward cache.
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await p.locator("#appearance").getAttribute("title"), "Switch to light mode");
    assert.deepEqual(await p.pageErrors(), []);
  });

  test("showcase copies plain commands and selects them when clipboard permission fails", async t => {
    const p = await newPage({ viewport: { width: 320, height: 720 } });
    t.after(() => p.close());
    await p.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: { async writeText(text) {
        if (document.body.dataset.copied) throw new Error("permission denied");
        document.body.dataset.copied = text;
      } } });
    });
    for (const path of ["/", "/portfolios/bitfield/"]) {
      await p.goto(path);
      const commands = p.locator(".command");
      for (const [i, lines] of ["npm ci\nnpm run dev", "npm run check\nnpm run build\nnpm run preview"].entries()) {
        await p.evaluate(() => delete document.body.dataset.copied);
        const button = commands.nth(i).locator("button");
        await button.press("Enter");
        assert.equal(await p.locator("body").getAttribute("data-copied"), lines);
        assert.equal(await button.innerText(), "Copied");
        await button.press("Enter");
        assert.equal(await button.innerText(), "Copy");
        assert.equal(await commands.nth(i).getByRole("status").innerText(), "Copy manually");
        assert.equal(await p.evaluate(() => window.getSelection().toString()), lines);
      }
    }
  });

  test("guide owner comparisons show real captures and work without scripting", async t => {
    const p = await newPage({ javaScriptEnabled: false, viewport: { width: 360, height: 780 } });
    t.after(() => p.close());
    for (const slug of Object.keys(examples)) {
      await p.goto("/portfolios/" + slug + "/");
      const edited = p.locator(".replacement img");
      assert.equal(await edited.getAttribute("src"), "/examples/" + slug + ".webp");
      assert.ok(await edited.evaluate(async el => { await el.decode(); return el.naturalWidth >= 960; }));
      await p.locator('label[for="original"]').click();
      assert.ok(await p.locator(".original img").isVisible());
      assert.ok(await edited.isHidden());
    }
  });
}
