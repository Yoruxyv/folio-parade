import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalog, editable, slugs } from "./catalog.mjs";
import { projects } from "../templates/bitfield/src/data/projects.ts";
import { test, before, after } from "node:test";
import { chromium } from "playwright";
import { unzipSync } from "fflate";
import { registerAccuracy } from "./refine-accuracy.mjs";
import { registerCreative } from "./refine-creative.mjs";
import { registerPickerTests } from "./picker.mjs";
import { registerShowcaseTests } from "./showcase.mjs";
import { registerEditorial } from "./refine-editorial.mjs";
import { registerDailies } from "./dailies.mjs";
import { registerTwenty } from "./twenty.mjs";
import { registerThirty } from "./thirty.mjs";
import { registerReadingAccessTests } from "./reading-access.mjs";
import { registerProjectReadingTests } from "./project-reading.mjs";
import { registerFlagships } from "./flagships.mjs";
import { alternatives, styles } from "../showcase/src/discovery.ts";
import { singleFile } from "../showcase/src/guide.ts";
import { registerForty, routedTarget, validRoute } from "./forty.mjs";
import { serve } from "../showcase/preview.mjs";

// Some examples lead to a resource or task instead of an email address.
const destination = (slug) => ({
  upstream: '#index a[href="#sources"]',
  "right-build": "#downloads a[download]",
  callout: 'a[href^="tel:"]',
  "first-run": '.downloads a[download$=".mjs"]',
  sidecar: 'a[download="rss.xml"]',
  "screen-test": "[data-zoom]",
  cutaway: "[data-result]",
  "bench-check": 'a[href="#help.river"]',
  "copy-night": "a.save[download]",
  "press-start-here": "a.kit",
  "double-bill": "a.turn",
  "low-water": "#work a",
})[slug] ?? 'a[href^="mailto:"]';
let server, browser;
before(async () => {
  server = await serve();
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => {
  await browser?.close();
  await server?.close();
});

async function visit(t, path, width = 1280, reducedMotion = "reduce", initScript) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("response", (res) => {
    if (res.status() >= 400) errors.push(res.status() + " " + res.url());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("requestfailed", (req) => {
    if (!req.failure()?.errorText.includes("ERR_ABORTED")) errors.push(req.url());
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  if (initScript) await page.addInitScript(initScript);
  await page.goto(server.origin + path);
  return page;
}

// Let picture media queries choose the new source before starting decode().
// A broken image is also complete, so checkPage still decodes every image.
async function checkResizedPage(page) {
  await page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve)),
  ));
  await page.evaluate(() => { for (const img of document.images) img.loading = "eager"; });
  await page.waitForFunction(() => [...document.images].every(img => img.complete));
  await checkPage(page);
}

async function checkPage(page) {
  const result = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) => {
        // These two viewers assign a full-size image when opened.
        if (!img.hasAttribute("src") && img.closest('dialog#viewer:not([open]), dialog[aria-labelledby="zoom-title"]:not([open])')) return;
        img.loading = "eager";
        return img.decode();
      }),
    );
    return {
      headings: document.querySelectorAll("h1").length,
      overflow: document.documentElement.scrollWidth - innerWidth,
      missing: [...document.links]
        .filter(
          (link) =>
            link.hash &&
            link.pathname === location.pathname &&
            !document.getElementById(link.hash.slice(1)),
        )
        .map((link) => link.hash),
      failedFonts: [...document.fonts]
        .filter((font) => font.status === "error")
        .map((font) => font.family),
    };
  });
  // Some enhanced links encode a view instead of scrolling to an element ID.
  if (result.missing.length) {
    const unresolved = [];
    for (const hash of result.missing) {
      if (!await validRoute(page, hash)) unresolved.push(hash);
    }
    result.missing = unresolved;
  }
  assert.deepEqual(result, { headings: 1, overflow: 0, missing: [], failedFonts: [] }, page.url());
}

test("gallery discovers every portfolio and switches thumbnail sizes", async (t) => {
  const page = await visit(t, "/", 390);
  await checkPage(page);
  assert.ok(slugs.length > 0, "Expected a nonempty starter inventory");
  assert.deepEqual(catalog.map(item => item.number), slugs.map((_, i) => i + 1));
  assert.equal(new Set(catalog.map(item => item.name)).size, slugs.length);
  assert.deepEqual(Object.keys(styles).sort(), [...slugs].sort());
  assert.equal(await page.locator("h1").innerText(), slugs.length + " free Astro templates.");
  // Only the explicitly configured repository may be an external navigation target.
  const repo = process.env.PUBLIC_SOURCE_LINKS === "false" ? "" : process.env.PUBLIC_REPOSITORY_URL;
  const outbound = await page.locator('a[href^="https:"]').evaluateAll(links => links.map(a => a.href));
  assert.deepEqual(outbound, repo ? [repo.replace(/\/$/, "")] : []);
  const cards = await page
    .locator("article a")
    .evaluateAll((links) => links.map((link) => link.pathname));
  assert.deepEqual(cards, slugs.map((slug) => "/templates/" + slug + "/"));
  assert.ok(await page.locator('[data-preview="mobile"] img:visible').count());
  await page.locator('[data-view="desktop"]').click();
  await checkPage(page);
  await page.reload();
  assert.ok(await page.locator('[data-preview="desktop"] img:visible').count());
  assert.equal(await page.locator('picture[data-preview="mobile"]').count(), slugs.length);
  assert.equal(await page.locator('.cover img:visible').count(), 1);
});

test("keyboard filtering keeps the chooser, guides, preview and download together", async (t) => {
  const p = await visit(t, "/", 390);
  const picker = p.getByRole("combobox", { name: "Filter by category" });
  const categories = [
    "developer", "creative", "software", "games", "personal", "publishing",
    "services", "local", "research", "events",
  ];
  const rows = await p.locator(".entry").evaluateAll(entries => entries.map(entry => ({
    slug: entry.dataset.template, groups: entry.dataset.categories.split(" "),
  })));
  assert.deepEqual(rows.map(row => row.slug), slugs);
  assert.ok(rows.every(row => row.groups.every(group => categories.includes(group))));
  assert.equal(await picker.inputValue(), "all");
  for (const category of categories) {
    await picker.press("ArrowDown");
    const matches = rows.filter(row => row.groups.includes(category)).map(row => row.slug);
    assert.ok(matches.length, category);
    assert.equal(new URL(p.url()).searchParams.get("category"), category);
    assert.equal(await p.locator("#results").textContent(), matches.length + " templates");
    const buttons = p.locator(".entry:visible");
    assert.deepEqual(await buttons.evaluateAll(nodes => nodes.map(n => n.dataset.template)), matches);
    assert.deepEqual(
      await p.locator(".choices .detail:visible").evaluateAll(links => links.map(a => a.pathname)),
      matches.map(slug => "/portfolios/" + slug + "/"),
    );
    await buttons.first().press("ArrowUp");
    const last = matches.at(-1);
    assert.equal(await p.locator('.entry:focus[aria-pressed="true"]').getAttribute("data-template"), last);
    assert.equal(await p.locator("article:visible").getAttribute("id"), last);
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/" + last + ".zip");
    await p.keyboard.press("ArrowDown");
    assert.equal(await p.locator("article:visible").getAttribute("id"), matches[0]);
  }
  await picker.press("Home");
  assert.equal(await p.locator(".entry:visible").count(), slugs.length);
  assert.equal(new URL(p.url()).searchParams.has("category"), false);
  await p.goBack();
  assert.equal(await picker.inputValue(), "events");
  await p.reload();
  assert.equal(await picker.inputValue(), "events");
  assert.ok(await p.locator('[data-template="aftertalk"]').isVisible());
  assert.ok(await p.locator('[data-template="first-run"]').isHidden());
  await picker.press("Tab");
  assert.equal(await p.locator(".entry:focus").count(), 1);
  await p.keyboard.press("End");
  assert.equal(await p.locator(".entry:focus").getAttribute("data-template"), "bench-check");
  await p.keyboard.press("Home");
  assert.equal(await p.locator(".entry:focus").getAttribute("data-template"), "load-in");
  await p.keyboard.press("Tab");
  assert.ok(await p.locator(".info:focus").count());
});

test("gallery search finds every category, ranks guide terms and respects the active filter", async t => {
  const page = await visit(t, "/");
  const search = page.getByRole("searchbox", { name: "Search templates" });
  const results = () => page.locator(".entry:visible").evaluateAll(nodes => nodes.map(n => n.dataset.template));
  const picker = page.locator("#category");
  const categories = await picker.locator("option").evaluateAll(options => options.slice(1).map(o => [o.value, o.text]));
  for (const [id, label] of categories) {
    await picker.selectOption(id);
    const expected = await results();
    await picker.selectOption("all");
    await search.fill(label);
    assert.deepEqual(await results(), expected, label);
    await search.clear();
  }
  for (const [term, slug] of [
    ["open source", "upstream"], ["CV", "looseleaf"], ["academic", "estuary"], ["musician", "load-in"],
    ["RSS", "sidecar"], ["café", "half-past"], ["cafe", "half-past"], ["CLI", "first-run"],
  ]) {
    await search.fill(term);
    assert.equal((await results())[0], slug, term);
    assert.equal(await page.locator("article:visible").getAttribute("id"), slug);
    assert.equal(await page.locator("#guides .detail:visible").first().getAttribute("href"), "/portfolios/" + slug + "/");
    assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/" + slug + ".zip");
  }
  await search.fill("blog");
  assert.ok((await results()).includes("sidecar"));
  await picker.selectOption("developer");
  assert.deepEqual(await results(), ["sidecar"]);
  await page.reload();
  assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/sidecar.zip");
});

test("gallery search keeps the selected preview, guide and ZIP together across history and empty results", async t => {
  const p = await visit(t, "/?q=cafe+menu&view=mobile", 320);
  const search = p.getByRole("searchbox", { name: "Search templates" });
  const matches = () => p.locator("#guides li:visible").count();
  const preview = () => p.locator("article:visible").getAttribute("id");
  assert.equal(await preview(), "half-past");
  assert.equal(await matches(), 1);
  assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/half-past.zip");
  await p.locator("#category").selectOption("developer");
  assert.equal(await matches(), 0);
  assert.equal(await p.locator(".zip:visible, .launch:visible, .entry:visible").count(), 0);
  await p.getByRole("button", { name: "Clear search and filters" }).click();
  assert.equal(await matches(), slugs.length);
  assert.equal(await search.inputValue(), "");
  assert.ok(await search.evaluate(el => el === document.activeElement));
  await p.goBack();
  assert.equal(await search.inputValue(), "cafe menu");
  assert.equal(await matches(), 0);
  await p.goForward();
  await search.fill("parting line");
  await p.reload();
  assert.equal(await preview(), "parting-line");
  assert.equal(await p.locator(".info").getAttribute("href"), "/portfolios/parting-line/");
  assert.ok(await p.locator('[data-preview="mobile"] img:visible').count());
  assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/parting-line.zip");
});


test("returning from a guide keeps the selected starter, screenshot and real ZIP", async (t) => {
  const page = await visit(t, "/", 390);
  const picker = page.locator("#category");
  await picker.selectOption("software");
  await page.locator('[data-template="first-run"]').click();
  await page.locator('[data-view="mobile"]').click();
  await page.locator(".info").click();
  assert.equal(new URL(page.url()).pathname, "/portfolios/first-run/");
  await page.goBack();

  async function checkSelection() {
    assert.equal(await picker.inputValue(), "software");
    assert.equal(await page.locator('.entry[aria-pressed="true"]').getAttribute("data-template"), "first-run");
    assert.equal(await page.locator("article:visible h2").innerText(), "First Run");
    assert.equal(await page.locator('[data-view][aria-pressed="true"]').getAttribute("data-view"), "mobile");
    assert.equal(await page.locator(".cover img:visible").getAttribute("src"), "/previews/first-run-mobile.webp");
    assert.equal(await page.locator(".info").getAttribute("href"), "/portfolios/first-run/");
    assert.equal(await page.locator(".info").innerText(), "First Run guide ↗");
    assert.equal(await page.locator(".launch").getAttribute("aria-label"), "Live preview of First Run");
    assert.equal(await page.locator(".zip").getAttribute("aria-label"), "Download ZIP for First Run");
    for (const selector of [".launch", "article:visible .cover"]) {
      assert.equal(await page.locator(selector).getAttribute("href"), "/templates/first-run/?category=software&view=mobile");
    }
    assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
  }
  await checkSelection();
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator(".zip").click()]);
  assert.equal(download.suggestedFilename(), "first-run.zip");
  const files = unzipSync(readFileSync(await download.path()));
  assert.equal(JSON.parse(Buffer.from(files["first-run/package.json"])).name, "first-run");
  assert.match(Buffer.from(files["first-run/README.md"]).toString(), /First Run/);
  await page.goForward();
  assert.equal(new URL(page.url()).pathname, "/portfolios/first-run/");
  await page.goBack();
  await page.reload();
  await checkSelection();
  for (const [hash, name] of [["choose", "Browse all"], ["start", "Getting started"]]) {
    await page.getByRole("link", { name, exact: true }).click();
    assert.equal(new URL(page.url()).hash, "#" + hash);
    await checkSelection();
  }
});

test("guide navigation returns to the right gallery section with the same template", async t => {
  const page = await visit(t, "/portfolios/first-run/", 320);
  for (const [name, hash] of [["Browse all", "#choose"], ["Getting started", "#start"]]) {
    await page.getByRole("link", { name, exact: true }).press("Enter");
    await page.waitForURL(url => url.pathname === "/" && url.hash === hash);
    assert.equal(await page.locator(".info").getAttribute("href"), "/portfolios/first-run/");
    assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
    await page.goBack();
  }
});

test("Browse all can clear a search and category without losing the selected template", async t => {
  const page = await visit(t, "/?category=software&q=cli&view=mobile&ref=docs", 320);
  await page.getByRole("link", { name: "Browse all", exact: true }).click();
  const cards = page.locator("#guides li:visible");
  assert.equal(await cards.count(), 1);
  const reset = page.getByRole("link", { name: `Clear filters and show all ${slugs.length} templates` });
  assert.match(await page.locator("#choose > p").innerText(), /1 template matches\.\s+Clear filters/);
  await reset.click();
  await reset.waitFor({ state: "hidden" });
  await cards.first().waitFor();
  const url = new URL(page.url());
  assert.equal(url.hash, "#choose");
  assert.deepEqual(Object.fromEntries(url.searchParams), { template: "first-run", view: "mobile", ref: "docs" });
  assert.equal(await cards.count(), slugs.length);
  assert.ok(await reset.isHidden());
  assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/first-run.zip");
  await page.goBack();
  await page.waitForFunction(() => document.querySelector("#query").value === "cli");
  assert.equal(await cards.count(), 1);
  assert.equal(await page.locator("#query").inputValue(), "cli");
  assert.equal(await page.locator("#category").inputValue(), "software");
});

test("gallery validates shared state and preserves overlapping choices in category history", async (t) => {
  const p = await visit(t, "/?category=software&template=sidecar&view=mobile&ref=docs");
  const picker = p.locator("#category");
  const slug = () => p.locator("article:visible").getAttribute("id");
  assert.equal(await slug(), "sidecar");
  assert.ok(await p.locator('[data-preview="mobile"] img:visible').count());
  await picker.selectOption("developer");
  assert.equal(await slug(), "sidecar");
  const lastDeveloper = await p.locator(".entry:visible").last().getAttribute("data-template");
  assert.ok(lastDeveloper && lastDeveloper !== "sidecar");
  await p.locator('[data-template="sidecar"]').press("End");
  await p.locator('[data-view="desktop"]').click();
  assert.equal(await slug(), lastDeveloper);
  assert.equal(new URL(p.url()).searchParams.get("ref"), "docs");
  await p.goBack();
  assert.equal(await picker.inputValue(), "software");
  assert.equal(await slug(), "sidecar");
  assert.ok(await p.locator('[data-preview="mobile"] img:visible').count());
  await p.goForward();
  assert.equal(await slug(), lastDeveloper);
  assert.ok(await p.locator('[data-preview="desktop"] img:visible').count());

  const home = new URL("/", p.url());
  for (const [query, group, selected] of [
    ["category=local&template=sidecar&view=bogus", "local", "half-past"],
    ["category=unknown&template=no-such-item", "all", "looseleaf"],
  ]) {
    await p.goto(home + "?" + query);
    assert.equal(await picker.inputValue(), group);
    assert.equal(await slug(), selected);
    assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/" + selected + ".zip");
    assert.ok(await p.locator('[data-preview="desktop"] img:visible').count());
  }
});

test("gallery saves the last repeated arrow without intercepting browser shortcuts", async (t) => {
  const p = await visit(t, "/?category=software&template=first-run");
  await p.locator('[data-template="first-run"]').focus();
  const count = await p.evaluate(() => history.length);
  const selected = () => p.evaluate(() => new URL(location.href).searchParams.get("template"));
  await p.keyboard.down("ArrowDown");
  await p.keyboard.down("ArrowDown");
  await p.keyboard.down("ArrowDown");
  assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/cutaway.zip");
  assert.equal(await selected(), "sidecar");
  await p.keyboard.up("ArrowDown");
  assert.equal(await selected(), "cutaway");
  assert.equal(await p.locator(".zip").getAttribute("href"), "/downloads/cutaway.zip");
  assert.equal(await p.evaluate(() => history.length), count);
  const allowed = await p.evaluate(() =>
    document.activeElement.dispatchEvent(new KeyboardEvent("keydown", {
      key: "ArrowLeft", altKey: true, bubbles: true, cancelable: true,
    })),
  );
  assert.ok(allowed);
  assert.equal(await p.locator(".entry:focus").getAttribute("data-template"), "cutaway");
});

test("gallery keeps one sharp screenshot in view and leaves unselected images lazy", async (t) => {
  for (const [width, height, deviceScaleFactor] of [[390, 844, 3], [1440, 900, 2]]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor, reducedMotion: "reduce",
    });
    t.after(() => page.close());
    const requests = new Set();
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith("/previews/")) requests.add(path);
    });
    await page.goto(server.origin + "/");
    const modes = width === 390 ? ["mobile", "desktop"] : ["desktop", "mobile"];
    for (const [index, mode] of modes.entries()) {
      if (index) await page.locator(`[data-view="${mode}"]`).click();
      const image = page.locator('.cover img:visible');
      const preview = await image.evaluate(async el => {
        el.scrollIntoView({ block: "center" });
        await el.decode();
        const file = new Image();
        file.src = el.currentSrc;
        await file.decode();
        return {
          width: el.getBoundingClientRect().width,
          pixels: file.naturalWidth,
          mode: el.closest("picture").dataset.preview,
        };
      });
      assert.equal(preview.mode, mode);
      assert.ok(preview.pixels >= Math.ceil(preview.width * deviceScaleFactor));
      if (mode === "mobile") assert.equal(preview.width, Math.min(width - 40, 390));
      assert.equal(requests.size, index + 1);
    }
  }
});

test("gallery requests one deep-linked preview and none in the guide-only view", async t => {
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, javaScriptEnabled,
    });
    t.after(() => page.close());
    const requested = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith("/previews/")) requested.push(path);
    });
    await page.goto(server.origin + "/?template=trestle&view=mobile");
    if (javaScriptEnabled) {
      const selected = await page.locator("#trestle .cover img:visible").evaluate(async image => {
        await image.decode();
        return new URL(image.currentSrc).pathname;
      });
      assert.match(selected, /^\/previews\/trestle-mobile-/);
      assert.deepEqual(requested, [selected]);
    } else {
      assert.equal(await page.locator("#guides li:visible").count(), slugs.length);
      assert.equal(await page.locator(".collection:visible").count(), 0);
      assert.deepEqual(requested, []);
    }
  }
});

test("every guide links to native 2x desktop and 3x phone captures", async (t) => {
  const page = await visit(t, "/portfolios/" + slugs[0] + "/", 390);
  for (const slug of slugs) {
    if (slug !== slugs[0]) await page.goto(server.origin + "/portfolios/" + slug + "/");
    const dimensions = await page.locator("figcaption a").evaluateAll(links =>
      Promise.all(links.map(async link => {
        const file = new Image();
        file.src = link.href;
        await file.decode();
        return [file.naturalWidth, file.naturalHeight];
      })),
    );
    assert.deepEqual(dimensions, [[2880, 1800], [1170, 2532]], slug);
  }
});

test("preview resizes the live site and switches templates", async (t) => {
  const page = await visit(t, "/templates/bitfield/", 375);
  assert.deepEqual(
    await page.locator("#previews button").evaluateAll(options => options.map(o => [o.textContent.trim(), o.getAttribute("formaction")])),
    catalog.map(({ name, slug }) => [name, "/templates/" + slug + "/"]),
  );
  for (const width of [1440, 768, 390]) {
    await page.locator('[data-width="' + width + '"]').click();
    await page.waitForFunction(
      (width) => document.querySelector("iframe").contentWindow.innerWidth === width,
      width,
    );
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375);
  }
  await page.frameLocator("iframe").locator(".tilt button").first().click();
  assert.match(await page.frameLocator("iframe").locator("#mode").innerText(), /KNOT/);
  await page.locator("#picker").press("Home");
  assert.equal(await page.locator("[data-active]").innerText(), "Looseleaf");
  assert.equal(await page.locator(".download").getAttribute("href"), "/downloads/bitfield.zip");
  assert.equal(await page.getByRole("button", { name: "Open", exact: true }).count(), 0);
  await page.getByRole("option", { name: "Looseleaf" }).click();
  await page.waitForURL(url => url.pathname === "/templates/looseleaf/");
  await page.frameLocator("iframe").locator("#print").waitFor();
  assert.equal(await page.evaluate(() => document.querySelector("iframe").contentWindow.innerWidth), 390);
  assert.equal(await page.locator(".download").getAttribute("href"), "/downloads/looseleaf.zip");
});

test("preview lets a keyboard user browse from the closed picker without changing the live demo", async t => {
  const page = await visit(t, "/templates/looseleaf/", 1440);
  await page.getByRole("button", { name: "Mobile" }).press("Enter");
  const start = page.url();
  const picker = page.getByRole("combobox", { name: "Choose a template" });
  await page.getByRole("link", { name: "Back to gallery" }).press("Tab");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.locator("[data-active]").getAttribute("formaction"), "/templates/bitfield/");
  assert.equal(await picker.innerText(), "Looseleaf");
  assert.equal(await page.getByRole("option", { selected: true }).innerText(), "Looseleaf");
  assert.ok(await picker.evaluate(el => el === document.activeElement));
  await page.keyboard.press("Tab");
  assert.equal(page.url(), start);
  assert.equal(await page.locator("iframe").getAttribute("src"), "/demos/looseleaf/");
  const activeZip = page.getByRole("link", { name: "Download ZIP for Looseleaf" });
  assert.equal(await activeZip.getAttribute("href"), "/downloads/looseleaf.zip");
  assert.equal(await picker.getAttribute("aria-expanded"), "false");
  assert.ok(await page.getByRole("button", { name: "Fit" }).evaluate(el => el.matches(":focus-visible")));
});

for (const { slug } of catalog) {
  // One download per browser context, independent of Chromium's multiple-download policy.
  test(slug + " downloads the selected starter from the gallery", async (t) => {
    const start = slug === slugs[0] ? slugs[1] : slugs[0];
    const page = await visit(t, "/?template=" + start);
    assert.equal(await page.locator("article:visible").getAttribute("id"), start);
    await page.locator(`.entry[data-template="${slug}"]`).click();
    assert.equal(await page.locator("article:visible").getAttribute("id"), slug);
    assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/" + slug + ".zip");
    const [download] = await Promise.all([page.waitForEvent("download"), page.locator(".zip").click()]);
    assert.equal(download.suggestedFilename(), slug + ".zip");
    assert.deepEqual(readFileSync(await download.path()), readFileSync("showcase/dist/downloads/" + slug + ".zip"));
  });

  test(slug + " renders at phone, tablet and desktop widths", async (t) => {
    const page = await visit(t, "/demos/" + slug + "/", 320);
    for (const width of [320, 390, 768, 820, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 844 });
      await checkResizedPage(page);
    }
    assert.ok(await page.locator(destination(slug)).count(), slug);
    await page.setViewportSize({ width: 390, height: 844 });
    // The club uses data-open to change exhibits. Its print viewer has a separate button.
    const opener = slug === "one-person-club" ? "[data-inspect]" : "[data-open]";
    for (const trigger of await page.locator(opener + ":visible").all()) {
      await trigger.press("Enter");
      const dialog = page.locator("dialog[open]");
      await dialog.waitFor();
      await checkPage(page);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
  });
}

for (const slug of ["daymark", "second-edition"]) {
  test(slug + " links each dialog to a standalone page with matching content", async (t) => {
    const page = await visit(t, "/demos/" + slug + "/", 375);
    const links = await page
      .locator("a[data-open]")
      .evaluateAll((nodes) => nodes.map((a) => a.pathname));
    assert.ok(links.length);
    for (const [i, path] of links.entries()) {
      if (slug === "daymark") await page.locator("[data-select]").nth(i).click();
      await page.locator("a[data-open]").nth(i).click();
      const title = await page.locator("dialog[open] h2").innerText();
      assert.equal(await page.locator("dialog[open] .permalink").getAttribute("href"), path);
      await page.locator("dialog[open] .permalink").click();
      await page.waitForURL(server.origin + path);
      await checkPage(page);
      assert.equal(await page.locator("h1").innerText(), title);
      if (slug === "second-edition") {
        if (i > 0) {
          assert.ok(await page.locator("article.large").isVisible());
          await page.locator(".size").press("Enter");
          assert.equal(await page.locator("article.large").count(), 0);
        }
        await page.locator(".size").press("Enter");
        await page.locator("article.large").waitFor();
      }
      await page.locator("main > a:first-child, .reader .tools a").click();
      await page.waitForURL((url) => url.pathname === "/demos/" + slug + "/");
    }
  });
}

test("Penumbra keeps a plain one-pixel track and a keyboard-adjustable brass handle", async t => {
  const page = await visit(t, "/demos/penumbra/", 1440);
  const dial = page.getByRole("slider", { name: "Turn the brass" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const track = await dial.evaluate(input => {
      const style = getComputedStyle(input);
      return [style.backgroundImage, style.backgroundSize, style.backgroundRepeat];
    });
    assert.match(track[0], /^linear-gradient\(/);
    assert.doesNotMatch(track[0], /repeating-|\), linear-gradient/);
    assert.deepEqual(track.slice(1), ["100% 1px", "no-repeat"]);
    assert.equal(await page.locator(".dial > path").count(), 36);
    await dial.press("Home");
    await dial.press("ArrowRight");
    assert.equal(await dial.inputValue(), "1");
    assert.equal(await page.locator("#angle").textContent(), "1°");
    await dial.press("End");
    assert.equal(await dial.inputValue(), "90");
  }
});

test("Penumbra connects all three projections to the incident and preserves case history", async t => {
  const page = await visit(t, "/demos/penumbra/", 390);
  const dial = page.locator("#light");
  for (const [degrees, shape, headline] of [
    [0, "Receipts", "Two orders."],
    [45, "Keyhole", "Same intent?"],
    [90, "Key", "One order."],
  ]) {
    const stop = page.getByRole("button", { name: shape, exact: true });
    await stop.press("Enter");
    assert.equal(await stop.getAttribute("aria-pressed"), "true");
    assert.equal(await dial.inputValue(), String(degrees));
    assert.equal(await dial.getAttribute("aria-valuetext"), degrees + " degrees, " + shape);
    assert.equal(await page.locator('h1 [aria-hidden="false"] em').innerText(), headline);
  }
  await dial.press("Home");
  assert.equal(await dial.inputValue(), "0");
  await page.locator(".read").press("Enter");
  await page.waitForURL("**/#case-counterfoil");
  assert.deepEqual(await page.locator("#proof tbody td:last-child").allTextContents(), ["C07", "C07"]);
  await page.locator("#proof summary").press("Space");
  assert.ok(await page.locator("#proof pre").isVisible());
  await page.locator("#case-counterfoil .return").press("Enter");
  await page.waitForURL("**/#work");
  assert.equal(await page.locator(".record[open]").count(), 0);
  await page.locator("#case-lantern > summary").press("Space");
  assert.equal(new URL(page.url()).hash, "#case-lantern");
  await page.goBack();
  await page.locator(".record[open]").waitFor({ state: "detached" });
  assert.equal(new URL(page.url()).hash, "#work");
  await page.goForward();
  await page.locator("#case-lantern .entry").waitFor();
  await page.reload();
  assert.ok(await page.locator("#case-lantern .entry").isVisible());
});

test("project keys switch summaries before opening a stable case address", async t => {
  const page = await visit(t, "/demos/key-travel/", 375);
  const tabs = page.getByRole("tab");
  await tabs.first().press("End");
  const last = tabs.last();
  assert.equal(await last.getAttribute("aria-selected"), "true");
  const target = await page.locator("#open").getAttribute("href");
  assert.equal(new URL(page.url()).hash, "");
  await last.press("Enter");
  await page.waitForURL(url => url.hash === target);
  assert.ok(await page.locator(target).isVisible());
  await page.goBack();
  assert.equal(new URL(page.url()).hash, "");
});

test("a collections record cannot take over the footer address", async t => {
  const page = await visit(t, "/demos/field-glass/", 375);
  await page.locator('nav a[href="#contact"]').first().press("Enter");
  assert.equal(await page.locator("#contact").evaluate(el => el.tagName), "FOOTER");
});

const interactions = {
  murmur: ["#play:not([hidden])", '#play:has-text("Free flock")'],
  "hand-to-hand": ["#exchange:not([hidden])", '#step:has-text("02 /")'],
  "two-ways-to-say-it": ["#turn:not([hidden])", '#stage[data-scene="1"]'],
  "photo-finish": ["#replay:not([hidden])", "#race:not([hidden])"],
  "breathing-room": [".verb:enabled", '.verb[aria-pressed="true"]'],
  "fold-distance": ["#fold:not([hidden])", '#fold[aria-expanded="true"]'],
  penumbra: ['[data-angle="90"]', '[data-angle="90"][aria-pressed="true"]'],
  "thread-count": ["#weave:not([hidden])", ".warp.arrival"],
  "field-glass": ["#note-02 button", '#note-02 button[aria-pressed="true"]'],
  northfall: [".thumbs button:nth-child(2)", '.thumbs button:nth-child(2)[aria-pressed="true"]'],
  bitfield: ["summary", "details[open]"],
  sill: [".entries button:nth-child(2)", "figure:nth-child(2):visible"],
  estuary: ["summary", "details[open] blockquote"],
  looseleaf: ['[aria-controls="campus"]', "#campus:visible"],
  noctilume: ["nav button:nth-child(2)", 'nav button:nth-child(2)[aria-pressed="true"]'],
};
for (const [slug, [trigger, expected]] of Object.entries(interactions)) {
  test(slug + " supports keyboard interaction", async (t) => {
    const page = await visit(t, "/demos/" + slug + "/", 375);
    await page.locator(trigger).first().press("Enter");
    await page.locator(expected).first().waitFor({ state: "attached" });
    if (slug === "northfall") {
      await page.locator("article:visible button[data-open]").press("Enter");
      assert.equal(
        await page.locator("dialog[open] h2").innerText(),
        await page.locator("article:visible h2").innerText(),
      );
    }
    if (slug === "estuary") {
      await page.locator("details[open] .copy").click();
      await page.locator("details[open] [role=status]:not(:empty)").waitFor();
    }
    if (slug === "looseleaf") {
      await page.emulateMedia({ media: "print" });
      assert.equal(await page.locator("#projects:visible, #campus:visible").count(), 2);
      assert.ok((await page.pdf({ preferCSSPageSize: true })).length > 1000);
    }
    if (slug === "noctilume") {
      const frame = page.frameLocator("article:visible iframe");
      await frame.locator("#fold").press("ArrowRight");
      assert.equal(await frame.locator("output").textContent(), "51");
    }
  });
}

test("Field Glass puts the owner first and keeps the catalogue and contact responsive", async t => {
  const page = await visit(t, "/demos/field-glass/", 1440);
  assert.deepEqual(await page.locator("h1").allTextContents(), ["Ada Mercer"]);
  assert.equal(await page.locator("header nav a").first().textContent(), "Catalogue");
  assert.equal(await page.locator("#catalogue-title").textContent(), "Catalogue");
  assert.equal(await page.locator("#work > article").count(), 4);
  assert.equal(await page.locator("#work details").count(), 4);
  assert.equal(await page.locator(".scale, #tick, .byline, #work .index, #work > nav").count(), 0);
  assert.equal(await page.locator("#about h2").textContent(), "About");
  assert.equal(await page.locator("#about h3").count(), 2);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await checkResizedPage(page);
    const owner = await page.locator(".info h1").boundingBox();
    const plate = await page.locator("#plate").boundingBox();
    const row = await page.locator("#work > article").first().boundingBox();
    const footer = await page.locator("footer").boundingBox();
    const picture = await page.locator(".endpaper").boundingBox();
    const address = await page.locator(".mail").boundingBox();
    assert.ok(row.width >= width * 0.85, "Catalogue row spans the available width");
    if (width === 1440) {
      assert.ok(owner.x + owner.width <= plate.x);
      assert.ok(footer.height > 500 && picture.height > 500);
    } else {
      assert.ok(owner.y + owner.height < plate.y);
      assert.ok(footer.height < 360 && picture.height >= 100);
      assert.ok(picture.y + picture.height <= address.y);
    }
  }
  const summary = page.locator("#work summary").first();
  await summary.press("Enter");
  assert.ok(await page.locator("#work details[open] p").first().isVisible());
  await summary.press("Enter");
  assert.equal(await page.locator("#work details[open]").count(), 0);
});

test("Field Glass returns from a catalogue project to the marked detail after resizing", async t => {
  const page = await visit(t, "/demos/field-glass/", 390);
  const plate = page.locator("#plate");
  const lens = page.locator(".lens");
  const mark = page.locator("#note-03 button");
  await mark.press("Enter");
  assert.equal(await mark.getAttribute("aria-pressed"), "true");
  await plate.press("ArrowLeft");
  assert.equal(await mark.getAttribute("aria-pressed"), "false");
  await plate.press("Escape");
  assert.ok(await lens.isHidden());
  await page.locator(".margin .read").press("Enter");
  await page.waitForURL("**/#record-loupe");
  await page.locator('[data-aim="2"]').press("Enter");
  await page.waitForURL("**/#plate");
  assert.ok(await page.locator("#plate:focus").count());
  assert.equal(await mark.getAttribute("aria-pressed"), "true");
  for (const width of [390, 1280, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await checkResizedPage(page);
    const distance = await mark.evaluate(button => {
      const lens = document.querySelector(".lens").getBoundingClientRect();
      const copy = document.querySelector(".copy").getBoundingClientRect();
      return Math.hypot(
        copy.left + copy.width * Number(button.dataset.x) / 100 - lens.left - lens.width / 2,
        copy.top + copy.height * Number(button.dataset.y) / 100 - lens.top - lens.height / 2,
      );
    });
    assert.ok(await lens.isVisible());
    assert.ok(distance < 0.1, "Marked point missed the sight at " + width + "px by " + distance);
  }
  assert.equal(await page.locator("footer img").getAttribute("src"),
    await page.locator(".original").getAttribute("src"));
});

test("gallery keeps the visible preview and free download in sync", async (t) => {
  const page = await visit(t, "/");
  await checkPage(page);
  await page.locator(".entry").first().press("ArrowDown");
  assert.equal(await page.locator("article:visible").getAttribute("id"), "daymark");
  for (const slug of slugs) {
    await page.locator('[data-template="' + slug + '"]').click();
    assert.equal(
      await page.locator("article:visible a").getAttribute("href"),
      "/templates/" + slug + "/",
    );
    assert.equal(await page.locator(".zip").getAttribute("href"), "/downloads/" + slug + ".zip");
    assert.equal(await page.locator(".info").getAttribute("href"), "/portfolios/" + slug + "/");
    assert.equal(await page.locator(".launch").getAttribute("href"), "/templates/" + slug + "/");
  }
  for (const width of [320, 390, 768, 950, 1152, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await checkResizedPage(page);
  }
});

for (const [slug, toggle] of [
  ["bitfield", "#spin"],
  ["noctilume", "#play"],
]) {
  test(slug + " plays, pauses and responds to reduced motion", async (t) => {
    const page = await visit(t, "/demos/" + slug + "/", 1080, "no-preference");
    const scope = slug === "noctilume" ? page.frameLocator("article:visible iframe") : page;
    const button = scope.locator(toggle);
    const surface = scope.locator("canvas");
    await surface.scrollIntoViewIfNeeded();
    const read = () => surface.evaluate((canvas) => canvas.toDataURL());
    const frame = async () => (await surface.elementHandle()).ownerFrame();
    async function verifyPlayback(playing) {
      assert.equal((await button.innerText()).toLowerCase(), playing ? "pause" : "play");
      const start = await read();
      if (playing) {
        await (
          await frame()
        ).waitForFunction((first) => document.querySelector("canvas").toDataURL() !== first, start);
      } else {
        await page.waitForTimeout(180);
        assert.ok(start === (await read()), "drawing must remain still");
      }
    }
    await verifyPlayback(true);
    await button.click();
    await verifyPlayback(false);
    await button.press("Enter");
    await verifyPlayback(true);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await (
      await frame()
    ).waitForFunction((sel) => document.querySelector(sel).textContent.trim() === "Play", toggle);
    await verifyPlayback(false);
    await page.reload();
    await (
      await frame()
    ).waitForFunction((sel) => document.querySelector(sel).textContent.trim() === "Play", toggle);
    await page.evaluate(() => document.fonts.ready);
    // Font readiness can precede the initial ResizeObserver delivery. Measure
    // the paused canvas after layout, not the browser's default 300 x 150 buffer.
    await surface.evaluate(() => new Promise(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    ));
    await verifyPlayback(false);
    const still = await read();
    if (slug === "bitfield") await page.locator(".tilt button").first().click();
    else await scope.locator("#fold").press("ArrowRight");
    assert.ok(still !== (await read()), "interactive control works while paused");
  });
}

test("looseleaf keeps the opening notebook inside a narrow phone during motion", async (t) => {
  const page = await visit(t, "/demos/looseleaf/", 320, "no-preference");
  // Restart the transitions under a paused clock so CI speed cannot skip the first few frames.
  await page.addStyleTag({ content: ".paper,.skills,section {animation-play-state:paused !important}" });
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const maximum = await page.evaluate(async () => {
      await document.fonts.ready;
      const parts = document.querySelectorAll(".paper,.skills,section:not([hidden])");
      for (const part of parts) part.style.animationName = "none";
      void document.body.offsetWidth;
      for (const part of parts) part.style.removeProperty("animation-name");
      const animations = [...parts].flatMap((el) => el.getAnimations());
      let extra = 0;
      for (let ms = 0; ms <= 900; ms += 50) {
        for (const animation of animations) animation.currentTime = ms;
        extra = Math.max(extra, document.documentElement.scrollWidth - innerWidth);
      }
      return extra;
    });
    assert.equal(maximum, 0);
  }
});

test("following anchors never scrolls or widens the scaled preview host", async (t) => {
  const page = await visit(t, "/templates/daymark/", 1080);
  async function check(frame, link, keyboard) {
    await frame.evaluate(() => scrollTo(0, 0));
    // The current spread or garment label may replace the clicked link.
    const hash = await link.getAttribute("href");
    if (keyboard) await link.press("Enter");
    else await link.click();
    // Fragment IDs can contain dots and slashes. A route opens its result,
    // and a walkthrough figure uses display:contents around its caption.
    let destination = frame.locator('[id="' + hash.slice(1) + '"]');
    if (hash.startsWith("#visit-")) destination = frame.locator("#result");
    destination = routedTarget(frame, hash) ?? destination;
    if (frame.url().includes("/screen-test/")) destination = destination.locator("figcaption");
    await destination.waitFor();
    const target = await destination.boundingBox();
    const pos = await page.evaluate(() => {
      const box = document.querySelector("main"),
        r = box.getBoundingClientRect(),
        i = box.querySelector("iframe").getBoundingClientRect();
      return {
        drift: [
          box.scrollTop,
          box.scrollLeft,
          scrollX,
          scrollY,
          document.documentElement.scrollWidth - innerWidth,
          Math.round(i.top - r.top),
        ],
        left: i.left,
        right: i.right,
        w: innerWidth,
        top: r.top,
        bottom: r.bottom,
      };
    });
    assert.deepEqual(pos.drift, [0, 0, 0, 0, 0, 0], page.url() + hash);
    assert.ok(pos.left >= -1 && pos.right <= pos.w + 1);
    assert.ok(target.y < pos.bottom && target.y + target.height > pos.top);
  }
  for (const slug of slugs) {
    await page.goto(server.origin + "/templates/" + slug + "/");
    await page.locator('[data-width="1440"]').click();
    const frame = page.frameLocator("iframe");
    await frame.locator("main").waitFor();
    const child = await (await page.locator("iframe").elementHandle()).contentFrame();
    const destinations = await frame
      .locator('a[href^="#"]:not(.skip):not([href="#top"]):visible')
      .evaluateAll(links => links.map(link => link.hash));
    const seen = new Map();
    for (const hash of destinations) {
      const links = frame.locator('a[href="' + hash + '"]:not(.skip):visible');
      const index = seen.get(hash) ?? 0;
      seen.set(hash, index + 1);
      // Returning from a note, sample or equipment choice restores its index links.
      if (!(await links.count())) {
        await child.goto(server.origin + "/demos/" + slug + "/");
        await links.first().waitFor();
      }
      // If a duplicate disappeared, verify its destination using the remaining link.
      try {
        await check(child, links.nth(Math.min(index, (await links.count()) - 1)), false);
      } catch (cause) {
        throw new Error("Preview link failed on " + slug + " " + hash, { cause });
      }
    }
    if (slug === "bitfield") {
      await page.locator('[data-width="390"]').click();
      const child = await (await page.locator("iframe").elementHandle()).contentFrame();
      for (const record of await child.locator("details").all()) {
        await record.locator("summary").press("Enter");
        await check(child, record.locator(".inspect"), true);
      }
    }
  }
  await page.goto(server.origin + "/templates/daymark/");
  const child = await (await page.locator("iframe").elementHandle()).contentFrame();
  for (const width of [1080, 820, 390]) {
    await page.setViewportSize({ width, height: 740 });
    for (const target of [1440, 768, 390, 0]) {
      await page.locator('[data-width="' + target + '"]').click();
      await page.waitForFunction(
        (w) =>
          document.querySelector("iframe").contentWindow.innerWidth ===
          (w || document.querySelector("main").clientWidth),
        target,
      );
      await check(child, child.locator('a[href="#about"]'), true);
    }
  }
});

test("Northfall lays the biography beside its label, then below on phones", async (t) => {
  const p = await visit(t, "/demos/northfall/");
  for (const width of [1440, 820, 390]) {
    await p.setViewportSize({ width, height: 844 });
    await p.locator('a[href="#photographer"]').press("Enter");
    const label = await p.locator("#photographer h2").boundingBox();
    const body = await p.locator("#photographer div").boundingBox();
    if (width > 780) {
      assert.ok(Math.abs(label.y - body.y) < 2 && label.width * 1.9 < body.width && label.x < body.x);
    } else assert.ok(label.y + label.height <= body.y && body.width > width * 0.85);
  }
});

test("switching sketches unloads the old one and discloses the reset", async (t) => {
  const page = await visit(t, "/demos/noctilume/", 390);
  await page.locator(".reset").waitFor();
  const sketch = page.frameLocator("article:visible iframe");
  const fold = sketch.locator("#fold");
  await fold.press("End");
  assert.equal(await fold.inputValue(), "100");
  for (const i of [1, 2, 0]) {
    await page.locator("nav button").nth(i).press("Enter");
    assert.equal(await page.locator("iframe[src]").count(), 1);
    await fold.waitFor();
    const main = sketch.getByRole("main");
    const name = ["Afterglow", "Undertow", "Halation"][i];
    assert.equal(await main.getByRole("heading", { level: 1, name }).count(), 1);
    assert.equal(await main.getByRole("img", { name: [/pleated rose/, /currents/, /lenses/][i] }).count(), 1);
    assert.equal(await fold.inputValue(), "50");
  }
});

test("Looseleaf can be printed or interrupted mid-release without losing either sheet", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 1330, "no-preference");
  await p.evaluate(() => document.fonts.ready);
  await p.locator("#resume").click();
  await p.locator("#leaf:visible").waitFor();
  assert.equal(await p.locator(".replica").count(), 1);
  await p.keyboard.press("Escape");
  assert.equal(await p.locator("#leaf:visible,.replica").count(), 0);
  assert.equal(await p.locator(".record section:visible").count(), 2);
  await p.locator("#book").press("Enter");
  await p.emulateMedia({ reducedMotion: "reduce" });
  // The canvas also starts hidden while the worker prepares its first pose.
  // Wait for the interrupted transfer to restore the actual notebook.
  await p.locator(".replica").waitFor({ state: "detached" });
  await p.locator("#leaf").waitFor({ state: "hidden" });
  await p.locator("main.book #turn:visible").waitFor();
  assert.equal(await p.locator("#projects:visible").count(), 1);
  await p.locator("#turn").press("Enter");
  await p.locator("#campus:visible").waitFor();
  await p.locator("#resume").press("Enter");
  assert.equal(await p.locator("#leaf:visible,.replica").count(), 0);
  await p.locator("#book").press("Enter");
  assert.equal(await p.locator("#campus:visible").count(), 1);
  const pdf = await p.pdf({ preferCSSPageSize: true });
  assert.equal(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length, 1);
  await p.locator("#campus:visible").waitFor();
  assert.equal(await p.locator("#projects:visible").count(), 0);
});

test("Looseleaf transfers the returned pixel buffer back to its inline worker", async (t) => {
  // Install the probe before warm-up. Changing motion preferences cancels a live turn.
  const page = await visit(t, "/demos/looseleaf/", 1280, "no-preference", () => {
    const returned = new WeakSet();
    window.Worker = class extends Worker {
      constructor(...args) {
        super(...args);
        // The renderer can transfer a reply again inside its own message handler.
        this.addEventListener("message", ({ data }) => returned.add(data.buffer));
      }
      postMessage(message, ...args) {
        const { buffer } = message;
        const bytes = buffer?.byteLength;
        super.postMessage(message, ...args);
        if (message.method === "render" && bytes)
          window.pixelBufferReused ??= returned.has(buffer) && buffer.byteLength === 0;
      }
    };
  });
  await page.evaluate(() => document.fonts.ready);
  await page.locator("#resume").click();
  await page.waitForFunction(() => window.pixelBufferReused !== undefined);
  assert.equal(await page.evaluate(() => window.pixelBufferReused), true);
  await page.locator(".replica").waitFor({ state: "detached" });
  assert.equal(await page.locator(".record section:visible").count(), 2);
});

test("Looseleaf rebuilds its textures once after a resize burst and on demand during a turn", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 1280, "no-preference", () => {
    window.uploads = [];
    const send = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (message, ...rest) {
      if (message.method === "upload") window.uploads.push(message.args[0]);
      return send.call(this, message, ...rest);
    };
  });
  await p.waitForFunction(() => window.uploads.includes("cv"));
  // A controlled clock separates intermediate frames from the end of the burst.
  await p.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await p.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  const take = () => p.evaluate(() => window.uploads.splice(0));
  const resize = () => p.evaluate(() => window.dispatchEvent(new Event("resize")));
  const initial = await take();
  for (let i = 0; i < 5; i++) {
    await resize();
    await p.clock.runFor(40);
  }
  assert.deepEqual(await take(), []);
  await p.clock.runFor(500);
  assert.deepEqual(await take(), initial);
  await resize();
  await p.evaluate(() => document.querySelector("#turn").click());
  assert.deepEqual(await take(), initial);
});


test("Looseleaf still draws and finishes a page turn without Worker", async (t) => {
  const page = await visit(t, "/demos/looseleaf/", 1280, "no-preference", () => {
    window.Worker = undefined;
  });
  await page.evaluate(() => document.fonts.ready);
  await page.locator("#turn").press("Enter");
  await page.locator("#leaf:visible").waitFor();
  await page.locator("#leaf").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#campus").isVisible());
});

test("Looseleaf dog-ear springs back on a short pull and commits on a full one", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 1280, "no-preference");
  await p.evaluate(() => document.fonts.ready);
  for (const pull of [0.1, 0.65]) {
    const { x, y, width } = await p.locator("#turn").boundingBox();
    const page = await p.locator("#projects").boundingBox();
    await p.mouse.move(x + width - 8, y + 7);
    await p.mouse.down();
    await p.mouse.move(x + width - 8 - pull * page.width, y + 40, { steps: 5 });
    await p.locator("#leaf:visible").waitFor();
    await p.mouse.up();
    await p.locator("#leaf").waitFor({ state: "hidden" });
    assert.equal(await p.locator("#campus").isVisible(), pull > 0.32);
  }
});

test("Bitfield keeps keyboard inspection on the rings before moving to the next build", async t => {
  const p = await visit(t, "/demos/bitfield/", 360);
  await p.setViewportSize({ width: 360, height: 680 });
  await p.locator("#explore").press("Enter");
  for (const [key, name] of [
    ["Tab", "Brief"], ["Tab", "Constraint"], ["Shift+Tab", "Brief"],
    ["Tab", "Constraint"], ["Tab", "Outcome"],
  ]) {
    await p.keyboard.press(key);
    const layer = p.locator("#layers :focus-visible");
    assert.equal(await layer.innerText(), name);
    const box = await layer.boundingBox();
    assert.ok(box.y >= 0 && box.y + box.height <= 680);
  }
  await p.keyboard.press("Tab");
  assert.ok(await p.locator("#next:focus-visible").count());
  await p.keyboard.press("Shift+Tab");
  await p.keyboard.press("Shift+Tab");
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("#reading").innerText(), projects[0].problem);
  const text = await p.locator("#reading").boundingBox();
  const button = await p.locator("#layers :focus-visible").boundingBox();
  assert.ok(text.y >= 0 && button.y + button.height <= 680);
});

test("Bitfield layers use owner text and the queue illustration is opt-in", async (t) => {
  const p = await visit(t, "/demos/bitfield/", 1300);
  const pixels = () => p.locator("canvas").evaluate((c) => c.toDataURL());
  const knot = await pixels();
  await p.locator(".tilt button").first().press("Enter");
  assert.match(await p.locator("#mode").innerText(), /KNOT/);
  assert.ok((await pixels()) !== knot);
  await p.locator("#explore").press("Enter");
  assert.equal(await p.locator("details[open]").count(), 1);
  await p.locator("#interrupt").press("Enter");
  assert.match(await p.locator("#trace").innerText(), /held locally/);
  await p.locator("#interrupt").press("Enter");
  assert.match(await p.locator("#trace").innerText(), /delivered in order/);
  await p.locator("#next").press("Enter");
  assert.equal(await p.locator("#sample").isVisible(), false);
  assert.equal(await p.locator("details[open] h3").innerText(), "Index garden");
  for (let i = 0; i < 3; i++) {
    await p.locator("#layers button").nth(i).press("Enter");
    assert.equal(await p.locator("#layers [aria-pressed=true]").count(), 1);
    assert.ok(
      (await p.locator("details[open]").innerText()).includes(await p.locator("#reading").innerText()),
    );
  }
  const original = await pixels();
  assert.equal(await p.locator("#spread").count(), 0);
  await p.locator("#layers button").first().press("Enter");
  assert.ok((await pixels()) !== original);
  const folded = await pixels();
  await p.locator(".tilt button").last().press("Enter");
  assert.ok((await pixels()) !== folded);
  await p.locator("#explore").press("Enter");
  assert.equal(await p.locator("#insight").isVisible(), false);
  assert.equal(await p.locator("details[open]").count(), 0);
});

test("Bitfield animates between poses and preserves its layer controls on a phone", async (t) => {
  const p = await visit(t, "/demos/bitfield/", 390, "no-preference");
  await p.locator("#explore").click();
  await p.locator("#layers button").last().click();
  assert.match(await p.locator("#reading").innerText(), /append-only/);
  await p.locator("#next").click();
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForFunction(() => document.querySelector("#spin").textContent.trim() === "Play");
  await checkPage(p);
  const canvas = p.locator("canvas");
  await canvas.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await canvas.boundingBox();
  const read = () => canvas.evaluate((el) => el.toDataURL());
  const start = await read();
  await p.mouse.move(x + width * 0.32, y + height * 0.5);
  await p.mouse.down();
  await p.mouse.move(x + width * 0.55, y + height * 0.5, { steps: 4 });
  await p.mouse.up();
  assert.ok(start !== (await read()));
});

test("Looseleaf keeps the lifted sheet opaque between its bound edge and outer fold", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 1280, "no-preference");
  await p.evaluate(() => document.fonts.ready);
  const tab = await p.locator("#turn").boundingBox();
  const rect = await p.locator("#projects").boundingBox();
  await p.mouse.move(tab.x + tab.width - 9, tab.y + 8);
  await p.mouse.down();
  await p.mouse.move(tab.x + tab.width - 9 - rect.width * 0.24, tab.y + 36, { steps: 4 });
  await p.locator("#leaf:visible").waitFor();
  const pixels = await p.locator("#leaf").evaluate((leaf, { x, y, width }) => {
    const ctx = leaf.getContext("2d");
    const area = ctx.getImageData(
      Math.ceil(((x + width * 0.08) * leaf.width) / innerWidth),
      Math.ceil(((y + 100) * leaf.height) / innerHeight),
      Math.floor((width * 0.31 * leaf.width) / innerWidth),
      84,
    );
    let clear = 0,
      ink = 0;
    for (let i = 0; i < area.data.length; i += 4) {
      if (area.data[i + 3] !== 255) clear++;
      if (area.data[i] < 200) ink++;
    }
    return { clear, ink };
  }, rect);
  assert.equal(pixels.clear, 0);
  assert.ok(pixels.ink > 0);
  await p.mouse.up();
  await p.keyboard.press("Escape");
  await checkPage(p);
});

test("Bitfield reads the picked ring and retains the model and controls on a phone", async (t) => {
  const p = await visit(t, "/demos/bitfield/", 390);
  await p.locator("#explore").click();
  const canvas = p.locator("canvas");
  const point = await canvas.evaluate((c) => {
    const { width: w, height: h } = c;
    const data = c.getContext("2d").getImageData(0, 0, w, h).data;
    const r = c.getBoundingClientRect();
    for (let y = Math.floor(h * 0.9); y > h * 0.67; y--) {
      for (let x = Math.floor(w * 0.24); x < w * 0.46; x++) {
        if (data[(y * w + x) * 4 + 3] === 255)
          return { x: r.left + (x * r.width) / w, y: r.top + ((y - 4) * r.height) / h };
      }
    }
  });
  assert.ok(point);
  await p.mouse.click(point.x, point.y);
  assert.match(await p.locator("#reading").innerText(), /append-only/);
  assert.ok(await p.locator("#spin").evaluate((b) => b.getBoundingClientRect().bottom <= innerHeight));
  await p.keyboard.press("Escape");
  assert.equal(await p.locator("#insight").isVisible(), false);
  assert.ok(await p.locator("h1").isVisible());
});

test("Both flagships retain readable work when canvas is unavailable", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 390, "no-preference");
  await p.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await p.reload();
  await p.locator("#resume").press("Enter");
  assert.equal(await p.locator(".record section:visible").count(), 2);
  await p.goto(server.origin + "/demos/bitfield/");
  await p.locator("summary").first().press("Enter");
  assert.match(await p.locator("details[open]").innerText(), /append-only/);
  assert.equal(await p.locator("#explore").isVisible(), false);
  await checkPage(p);
});

test("Northfall moves the sample point, disables the loupe and keeps full prints", async (t) => {
  const p = await visit(t, "/demos/northfall/", 390);
  const lens = p.locator("article:visible .glass"),
    optic = lens.locator(".optic");
  assert.equal(await lens.isVisible(), false);
  await p.locator("#loupe").click();
  await lens.waitFor();
  const position = () => optic.evaluate((el) => el.style.backgroundPosition);
  const initial = await position();
  await lens.press("ArrowLeft");
  assert.notEqual(await position(), initial);
  const start = await lens.boundingBox();
  const x = start.x + start.width / 2;
  const y = start.y + start.height / 2;
  const prior = await position();
  await p.mouse.move(x, y);
  await p.mouse.down();
  await p.mouse.move(x - 92, y - 20, { steps: 6 });
  await p.mouse.up();
  assert.notEqual(await position(), prior);
  assert.ok(await p.evaluate(() => getSelection().isCollapsed));
  await p.locator("#loupe").click();
  assert.equal(await lens.isVisible(), false);
  await p.locator(".thumbs button").nth(1).click();
  assert.equal(await p.locator(".glass:visible").count(), 0);
  await p.locator("#loupe").click();
  await lens.waitFor();
  assert.match(await optic.evaluate((el) => el.style.backgroundImage), /erg\.webp/);
});
test("Northfall contains a desktop lens even before the mobile resize callback", async (t) => {
  const p = await visit(t, "/demos/northfall/", 1440);
  await p.addInitScript(() => {
    const Observer = window.ResizeObserver;
    window.ResizeObserver = class extends Observer {
      constructor(update) {
        super((...args) => {
          if (!window.holdResize) update(...args);
        });
      }
    };
  });
  await p.reload();
  // A smaller mounted print leaves native pixels for the desktop lens.
  await p.addStyleTag({ content: ".mount {max-width:780px;margin:auto}" });
  // ResizeObserver must measure the new fit before the conditional button can take focus.
  const lensButton = p.locator("#loupe");
  await lensButton.waitFor({ state: "visible" });
  await lensButton.press("Enter");
  assert.equal(await lensButton.getAttribute("aria-pressed"), "true");
  await p.waitForFunction(() => document.querySelector(".glass").getBoundingClientRect().left > 390);
  await p.evaluate(() => (window.holdResize = true));
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator("[data-open]").first().press("Enter");
  await p.locator("dialog[open]").waitFor();
  await checkPage(p);
});

test("Sill's small plate numbers have sufficient contrast against the paper", async (t) => {
  const p = await visit(t, "/demos/sill/", 390);
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: 844 });
    const ratios = await p.locator(".entries button span:first-child").evaluateAll((numbers) => {
      function luminance(rgb) {
        const [red, green, blue] = rgb.match(/\d+/g).map((channel) => {
          const x = Number(channel) / 255;
          return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      }
      const paper = luminance(getComputedStyle(document.body).backgroundColor);
      return numbers.map(
        (number) => (paper + 0.05) / (luminance(getComputedStyle(number).color) + 0.05),
      );
    });
    assert.ok(ratios.length && Math.min(...ratios) >= 4.5, "Plate number contrast at " + width);
  }
});

test("Sill rotates and lifts the model independently of the project plate", async (t) => {
  const p = await visit(t, "/demos/sill/", 390);
  const canvas = p.locator(".model canvas"),
    image = () => canvas.evaluate((el) => el.toDataURL());
  assert.equal(await canvas.isVisible(), false);
  await p.locator(".study").press("Enter");
  await p.locator("#pavilion[open]").waitFor();
  await canvas.waitFor();
  const start = await image();
  await p.locator(".bench input").press("End");
  await p.waitForFunction((url) => document.querySelector(".model canvas").toDataURL() !== url, start);
  const turned = await image();
  await p.locator(".lift").press("Enter");
  await p.waitForFunction((url) => document.querySelector(".model canvas").toDataURL() !== url, turned);
  assert.equal(await p.locator(".lift").getAttribute("aria-pressed"), "true");
  assert.equal(await p.locator("figure:visible").count(), 1);
  await p.keyboard.press("Escape");
  assert.ok(await p.locator(".study").evaluate((el) => el === document.activeElement));
  await p.locator(".entries button").nth(1).press("Enter");
  assert.equal(await canvas.isVisible(), false);
  await p.locator(".study").press("Enter");
  assert.equal(await p.locator(".bench input").inputValue(), "100");
  assert.equal(await p.locator(".lift").getAttribute("aria-pressed"), "true");
});
test("Daymark lets readers inspect both owner sections without losing the permanent case", async (t) => {
  const p = await visit(t, "/demos/daymark/", 390);
  const stage = p.locator(".stage article:visible"),
    opts = stage.locator(".sequence button");
  const url = await stage.locator("[data-open]").getAttribute("href");
  const result = await stage.locator(".takeaway").textContent();
  assert.ok(result.trim());
  assert.equal(await stage.locator(".direct").getAttribute("href"), url);
  for (const i of [1, 2, 0]) {
    await opts.nth(i).press("Enter");
    assert.equal(await stage.locator('.memo[aria-hidden="false"]').count(), Number(i !== 0));
    assert.equal(await stage.locator("[data-open]").getAttribute("href"), url);
    assert.ok(await stage.locator(".takeaway").isVisible());
    assert.equal(await stage.locator(".takeaway").textContent(), result);
  }
});
test("Second Edition gives each cover a reader and suppresses the flying jacket in reduced motion", async (t) => {
  const p = await visit(t, "/demos/second-edition/", 390);
  const items = p.locator(".shelves a");
  assert.equal(await items.count(), 3);
  assert.equal(await p.locator("#feature a").count(), 1);
  const paths = await p
    .locator("a[data-open]")
    .evaluateAll((nodes) => nodes.map((node) => node.pathname));
  assert.equal(new Set(paths).size, paths.length);
  for (let i = 0; i < (await items.count()); i++) {
    const book = items.nth(i);
    await book.press("Enter");
    await p.locator("dialog[open]").waitFor();
    assert.equal(await p.locator(".cover-motion").count(), 0);
    assert.equal(
      await p.locator("dialog[open]").getAttribute("id"),
      await book.getAttribute("data-open"),
    );
    await p.keyboard.press("Escape");
    assert.ok(await book.evaluate((b) => document.activeElement === b));
  }
});
test("Second Edition keeps the chosen text size across the permanent essay and history", async (t) => {
  const page = await visit(t, "/demos/second-edition/", 390);
  const book = page.locator(".shelves a").first();
  const path = await book.getAttribute("href");
  await book.press("Enter");
  await page.locator("dialog[open] .size").click();
  await page.locator("dialog[open] .permalink").click();
  await page.waitForURL(server.origin + path);
  await page.locator(".reader article.large").waitFor();
  await page.locator(".reader .size").click();
  await page.goBack();
  await book.press("Enter");
  assert.equal(await page.locator("dialog[open] .size").getAttribute("aria-pressed"), "false");
  await page.goForward();
  await page.locator(".reader .size:visible").waitFor();
  assert.equal(await page.locator(".reader .size").getAttribute("aria-pressed"), "false");
});

test("Estuary shows a still plate and keeps each exact citation accessible", async (t) => {
  const p = await visit(t, "/demos/estuary/", 390);
  assert.equal(await p.locator("input[type=range],.register").count(), 0);
  assert.ok(
    await p
      .locator("#papers h3")
      .first()
      .evaluate((el) => el.getBoundingClientRect().top < 600),
  );
  assert.ok(await p.locator(".lagoon canvas").evaluate((c) => c.toDataURL().length > 10000));
  const title = p.locator("#papers h3 a").first();
  assert.equal(await title.getAttribute("href"), "#paper-creek-edges");
  const cite = p.locator("blockquote").first();
  const text = await cite.textContent();
  await title.press("Enter");
  await p.locator("summary").first().press("Enter");
  assert.ok(await cite.isVisible());
  assert.equal(await cite.textContent(), text);
  assert.match(text, /^Fictional citation/);
});

test("Estuary selects the citation for manual copying if clipboard access fails", async (t) => {
  const page = await visit(t, "/demos/estuary/", 390);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new DOMException("Denied", "NotAllowedError")) },
    });
  });
  const paper = page.locator("#papers article").first();
  await paper.locator("summary").press("Enter");
  await paper.locator(".copy").click();
  assert.equal(
    await page.evaluate(() => getSelection().toString()),
    await paper.locator("blockquote").innerText(),
  );
  assert.match(await paper.locator('[role="status"]').innerText(), /Selected/);
});

test("Overprint swaps real originals without a layout switch", async (t) => {
  const p = await visit(t, "/demos/overprint/");
  assert.equal(await p.locator(".pull,canvas").count(), 0);
  const image = p.locator(".bed img").first(),
    swap = p.locator("button.inset");
  for (const file of ["stock", "orbit"]) {
    await swap.press("Enter");
    assert.ok(await image.evaluate((n) => n.src === n.parentElement.href && n.src.endsWith(".webp")));
    assert.ok((await image.getAttribute("src")).endsWith(file + ".webp"));
    assert.match(await p.locator(".legend").innerText(), file === "stock" ? /stationery/i : /cover/i);
  }
  assert.equal(await p.locator("#list, #posters").count(), 0);
  assert.equal(await p.locator("article[id^=plate-]").count(), 3);
});
test("Looseleaf reaches projects in one action and the shortcut stays out of print", async (t) => {
  const p = await visit(t, "/demos/looseleaf/", 390);
  assert.equal(await p.locator(".bookmark").count(), 0);
  await p.locator("#turn").press("Enter");
  await p.locator(".find-work").press("Enter");
  assert.equal(await p.evaluate(() => document.activeElement.id), "projects");
  assert.ok(await p.locator("#projects h3").first().isVisible());
  await p.emulateMedia({ media: "print" });
  assert.ok(await p.locator(".find-work").isHidden());
  assert.ok(await p.locator("#projects h3").first().isVisible());
  await p.emulateMedia({ media: "screen" });
  await p.locator("#resume").click();
  assert.ok(await p.locator(".find-work").isHidden());
});
test("Small walls open directly and skill choices replace each other", async (t) => {
  const wall = await visit(t, "/demos/jam-parade/", 320);
  assert.equal(await wall.locator(".filters").count(), 0);
  assert.equal(await wall.locator(".tiles article:visible").count(), 4);
  await wall.locator(".tiles button").first().press("Enter");
  await wall.locator("dialog[open] .commission").waitFor();
  const p = await visit(t, "/demos/breathing-room/", 390);
  for (const index of [0, 1]) {
    await p.locator(".verb").nth(index).press("Enter");
    assert.equal(await p.locator('.verb[aria-pressed=true]').count(), 1);
    assert.ok(await p.locator("#matches a").count());
  }
  assert.equal(await p.locator("#reset, #empty").count(), 0);
  await p.locator(".verb").nth(1).press("Enter");
  assert.ok(await p.locator("#results").isHidden());
});

test("Every static portfolio has real work and destinations with scripting disabled", async (t) => {
  const p = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  t.after(() => p.close());
  p.setDefaultTimeout(3000);
  const checks = {
    murmur: { article: 3, "a.worklink": 3 },
    "hand-to-hand": { article: 3, summary: 1 },
    "two-ways-to-say-it": { "#work": 1, "#staticGo": 1 },
    "photo-finish": { article: 3, summary: 3 },
    "breathing-room": { article: 3, ".verb:disabled": 3 },
    "fold-distance": { article: 6 },
    penumbra: { ".record[open] > summary": 3, ".record .entry": 3, "#proof table": 1 },
    "thread-count": { summary: 2 },
    "key-travel": { article: 3, "#tabs a": 3 },
    "field-glass": { "#work article": 4, "#work .standfirst": 4, "#work summary": 4, "#points li": 3, ".returns a": 3 },
    "cold-open": { "a.pick": 4, "a.read": 1 },
    "pocket-borough": { "a.address": 4, "a.notes-button": 1, "#projects h3 a[href*='/work/']": 4 },
    "last-train-home": { "a.project": 3, summary: 1 },
    "parting-line": { "a.source-link": 3, summary: 3 },
    "copy-night": { "a.save[download]": 3 },
    "press-start-here": { ".guide a[data-zoom]": 3, "a.kit": 1 },
    "double-bill": { "a.entry": 3, "a.turn": 1, summary: 2 },
    "visiting-hours": { summary: 1, 'a[download="button.svg"]': 1 },
    "low-water": { "#work li a": 3, "#record a": 1 },
    "one-person-club": { "article.case": 3, ".mugi:disabled": 1 },
    upstream: { "details summary": 3, "#sources li": 12 },
    "right-build": { "#downloads a[download]": 10, "#support summary": 4 },
    callout: { ".listing": 4, ".listing [data-link]": 20 },
    "first-run": { article: 6, ".downloads .sample": 6, '.downloads a[download$=".mjs"]': 2 },
    sidecar: { ".issue": 4, ".issue h3 a": 7 },
    "in-scope": { article: 3, ".revision": 3 },
    "screen-test": { "[data-zoom]": 3, figcaption: 3, "button[popovertarget]": 2 },
    aftertalk: { ".issue": 5, ".session": 8, 'a[download$=".ics"]': 3 },
    cutaway: { "[data-sample]": 2, "[data-result]": 6, ".proof": 6 },
    "bench-check": { "[data-sheet]": 4, "input[type=checkbox]": 10, summary: 10 },
    "load-in": { "nav a": 2, ".links a": 2 },
    switchback: { "article .entry": 3, ".pin": 3 },
    selvedge: { ".features a": 3, "article": 3 },
    footfall: { "article": 2, ".source a": 2 },
    dailies: { "article": 2, "header a": 2 },
    "witness-mark": { ".row": 2, "figure": 2 },
    gutter: { "figure": 6, "summary": 6 },
    "half-past": { ".dish": 7, "#visit": 1, ".service a": 2 },
    counterform: { "[data-proof]": 3, "#license": 1 },
    trestle: { "svg#plan": 1, ".finish": 2, ".summary": 1 },
    northfall: { ".original": 3, "#photographer a": 1 },
    sill: { ".entries a": 4, "figure a": 4, "#about-practice": 1 },
    looseleaf: { "#projects h3": 3, "#campus": 1 },
    bitfield: { summary: 3 },
    "second-edition": { "#feature a": 1, ".shelves a": 3 },
    noctilume: { ".stage h2": 3, ".notes p:first-of-type": 3, ".actions a": 3 },
    "jam-parade": { ".byline a": 4, "#bio a": 1 },
    estuary: { summary: 3, "#papers h3 a": 3 },
    overprint: { ".bed a": 3, ".originals a": 4 },
    daymark: { ".work a": 2, ".direct": 1, ".stage .facts": 1 },
  };
  assert.deepEqual(Object.keys(checks).sort(), slugs.slice().sort());
  for (const [s, selectors] of Object.entries(checks)) {
    await p.goto(server.origin + "/demos/" + s + "/");
    // Native popovers and checkboxes remain useful without script.
    // The paper bird retains its original drawing and disabled button without scripts.
    const native = { "breathing-room": 3, "screen-test": 2, "bench-check": 10, "one-person-club": 1 }[s] ?? 0;
    assert.equal(await p.locator("button:visible,input:visible").count(), native, s);
    if (s === "visiting-hours") await p.locator("summary").press("Enter");
    for (const [key, n] of Object.entries(selectors))
      assert.equal(await p.locator(key + ":visible").count(), n, s + " " + key);
    assert.ok(await p.locator(destination(s) + ":visible").count(), s);
    if (s === "screen-test") {
      await p.locator("[data-profile]").press("Enter");
      assert.ok(await p.locator("#profile").isVisible());
      await p.keyboard.press("Escape");
    }
    if (s === "bench-check") {
      const checkbox = p.locator("[data-task]").first();
      await checkbox.press("Space");
      assert.ok(await checkbox.isChecked());
    }
    if (s === "estuary" || s === "bitfield") {
      await p.locator("summary").first().press("Enter");
      assert.ok(
        await p
          .locator(s === "estuary" ? "details[open] blockquote" : "details[open] p")
          .first()
          .isVisible(),
      );
    }
    if (s === "looseleaf") {
      await p.emulateMedia({ media: "print" });
      assert.ok(await p.locator("#campus").isVisible());
      assert.equal(await p.locator("#projects h3:visible").count(), 3);
      assert.ok((await p.pdf()).length > 1000);
      await p.emulateMedia({ media: "screen" });
    }
    await checkPage(p);
  }
});
test("Northfall caps magnification at source detail and interrupts a burst of shutters", async (t) => {
  for (const deviceScaleFactor of [1, 2, 3]) {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor });
    t.after(() => p.close());
    await p.goto(server.origin + "/demos/northfall/");
    await p.waitForFunction(() => !document.querySelector(".settings").hidden);
    await p.locator("#loupe").click();
    await p.locator(".settings input").press("End");
    const result = await p.evaluate(() => {
      const img = document.querySelector(".panorama"),
        input = document.querySelector(".settings input");
      const zoom = +input.value / 10;
      const ratio = Math.min(img.width / img.naturalWidth, img.height / img.naturalHeight);
      const buttons = document.querySelectorAll(".thumbs button");
      for (const index of [1, 0, 2, 1, 0, 2]) buttons[index].click();
      return { native: zoom * ratio * devicePixelRatio, last: buttons[2].getAttribute("aria-pressed") };
    });
    assert.ok(result.native <= 1.00001);
    assert.equal(result.last, "true");
    await p.setViewportSize({ width: 1920, height: 1080 });
    await p.locator(".settings").waitFor({ state: "hidden" });
    assert.ok(await p.locator("article:visible [data-open]").isVisible());
  }
});
test("A case preview preserves the decision and leaves the complete account on its own URL", async (t) => {
  const p = await visit(t, "/demos/daymark/", 390);
  assert.ok((await p.locator(".direct").first().boundingBox()).y < 600);
  await p.locator("[data-open]").first().press("Enter");
  const headings = await p.locator("dialog[open] h3").allTextContents();
  assert.equal(headings.length, 2);
  await p.locator("dialog[open] .permalink").click();
  await p.waitForURL("**/work/meadow/");
  const full = await p.locator("main h2").allTextContents();
  assert.ok(full.length > headings.length);
  assert.deepEqual(full.slice(0, 2), headings);
});

for (const failure of ["disabled", "blocked"]) {
  test("showcase retains previews and downloads with scripts " + failure, async (t) => {
    const p = await browser.newPage({
      javaScriptEnabled: failure !== "disabled",
      viewport: { width: 320, height: 740 },
    });
    t.after(() => p.close());
    if (failure === "blocked") {
      await p.route("**/*", async (route) => {
        if (route.request().resourceType() !== "document") return route.continue();
        const response = await route.fetch();
        await route.fulfill({
          response,
          headers: { ...response.headers(), "content-security-policy": "script-src 'none'" },
        });
      });
    }
    await p.goto(server.origin + "/");
    await checkPage(p);
    assert.equal(await p.locator("button:visible, select:visible").count(), 0);
    for (const slug of slugs) {
      assert.ok(await p.locator('a[href="/templates/' + slug + '/"]:visible').count());
      assert.ok(await p.locator('a[download][href="/downloads/' + slug + '.zip"]:visible').count());
    }
    await p.goto(server.origin + "/templates/noctilume/");
    await checkPage(p);
    assert.equal(await p.locator("button:visible, select:visible").count(), 0);
    assert.ok(await p.locator("a.download").isVisible());
    assert.ok(await p.frameLocator("iframe").locator("h1").isVisible());
    await p.goto(server.origin + "/demos/noctilume/assets/light-study.html");
    assert.ok(await p.locator("main").isVisible());
    assert.equal(await p.locator("button:visible, input:visible").count(), 0);
  });
}

test("Bitfield reads every brief, constraint and outcome in place before optional inspection", async (t) => {
  const p = await visit(t, "/demos/bitfield/", 390);
  for (const [i, project] of projects.entries()) {
    const item = p.locator("#builds details").nth(i);
    const summary = item.locator("summary");
    await summary.press("Enter");
    for (const el of await item.locator("p").all()) assert.ok(await el.isVisible());
    assert.deepEqual(
      await item.locator("p").evaluateAll((ps) => ps.map((p) => p.lastChild.textContent.trim())),
      [project.summary, project.problem, project.outcome],
    );
    assert.ok((await item.innerText()).includes(project.stack));
    assert.equal(await p.locator("#explore").getAttribute("aria-expanded"), "false");
    assert.ok(await p.locator("summary:focus").count());
  }
  await p.setViewportSize({ width: 1360, height: 850 });
  assert.ok(await p.locator("details[open] .inspect").isVisible());
  await p.locator("details[open] .inspect").press("Enter");
  assert.equal(await p.locator("#project:focus").textContent(), projects.at(-1).title);
});

test("keyboard inspection keeps the focused project in view during smooth navigation", async (t) => {
  const p = await visit(t, "/demos/bitfield/", 1300, "no-preference");
  for (const width of [1300, 390]) {
    await p.setViewportSize({ width, height: 850 });
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await p.locator("summary").first().press("Enter");
    await p.locator("details[open] .inspect").press("Enter");
    await p.waitForFunction(() => {
      const section = document.querySelector(".console").getBoundingClientRect();
      const title = document.querySelector("#project:focus")?.getBoundingClientRect();
      return (
        section.top >= 0 && section.top < 24 && title && title.top > 0 && title.bottom < innerHeight
      );
    });
    await p.keyboard.press("Escape");
  }
});

test("all template guides and their download paths work without JavaScript", async (t) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 360, height: 780 } });
  t.after(() => page.close());
  await page.goto(server.origin);
  const paths = await page.locator(".choices .detail").evaluateAll(links => links.map(a => a.pathname));
  assert.deepEqual(paths, slugs.map(slug => "/portfolios/" + slug + "/"));
  const titles = new Set(), descriptions = new Set();
  for (const { slug, name, file, related: original } of catalog) {
    const related = alternatives(slug, original);
    const response = await page.goto(server.origin + "/portfolios/" + slug + "/");
    assert.equal(response.status(), 200);
    titles.add(await page.title());
    descriptions.add(await page.locator('meta[name="description"]').getAttribute("content"));
    assert.equal((await page.locator("main h1").textContent()).trim(), name);
    const instructions = await page.locator(".steps code").allTextContents();
    assert.ok(instructions.includes(editable(slug, file)), slug);
    assert.ok(instructions.includes(singleFile[slug]?.credits ?? "src/data/profile.ts"), slug);
    if (slug === "sidecar") assert.ok((await page.locator("#edit code").allTextContents()).includes("src/entries/"));
    const note = page.getByRole("heading", { name: "About the demo" }).locator("xpath=following-sibling::p[1]");
    assert.ok((await note.innerText()).length > 20, slug);
    assert.equal(original.length, [
      "cold-open", "last-train-home", "parting-line", "press-start-here",
      "double-bill", "visiting-hours", "low-water",
    ].includes(slug) ? 3 : 2, slug);
    assert.equal(await page.locator(".related h2").textContent(), "Compare templates.");
    assert.equal(new Set(related).size, related.length, slug);
    assert.ok(related.every(other => other !== slug && slugs.includes(other)), slug);
    assert.deepEqual(
      await page.locator(".related a").evaluateAll(links => links.map(a => a.pathname)),
      related.map(other => "/portfolios/" + other + "/"),
    );
    assert.equal(await page.locator(".actions a[download]").getAttribute("href"), "/downloads/" + slug + ".zip");
    assert.equal(await page.locator(".actions a").first().getAttribute("href"), "/templates/" + slug + "/");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360);
  }
  assert.equal(titles.size, slugs.length);
  assert.equal(descriptions.size, slugs.length);
});

registerReadingAccessTests(visit, checkPage, () => browser.newPage({ baseURL: server.origin }), checkResizedPage);
registerProjectReadingTests(visit, checkPage);
registerFlagships(visit, checkPage, () => browser.newPage({ baseURL: server.origin }));

registerDailies(visit, checkPage);
registerTwenty(visit, checkPage);
registerThirty(visit, checkPage);
registerForty(visit, checkPage);

registerAccuracy(visit, checkPage);
registerCreative(visit, checkPage);
registerPickerTests(visit, checkPage);
registerShowcaseTests(options => browser.newPage({ ...options, baseURL: server.origin }));
registerEditorial(visit, checkPage);

for (const [slug, width, height, target] of [
  ["bench-check", 768, 1024, ".board"],
  ["parting-line", 1280, 720, ".copy"],
  ["copy-night", 768, 1024, ".scanner"],
]) {
  test(slug + " keeps the work area in place when display fonts arrive", async t => {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    t.after(() => page.close());
    const fonts = Promise.withResolvers();
    await page.route(/\.(woff2|ttf)$/, async route => {
      await fonts.promise;
      await route.continue();
    });
    const top = () => page.locator(target + ":visible").first().evaluate(el => el.getBoundingClientRect().top);
    let fallback;
    try {
      await page.goto(server.origin + "/demos/" + slug + "/", { waitUntil: "domcontentloaded" });
      fallback = await top();
      assert.equal(await page.evaluate(() => document.fonts.status), "loading");
    } finally {
      fonts.resolve();
    }
    await page.evaluate(() => document.fonts.ready);
    const settled = await top();
    // A whole heading line or the waveform changing rows would move the target much farther.
    assert.ok(Math.abs(settled - fallback) < 16, slug + " moved from " + fallback + " to " + settled);
  });
}
