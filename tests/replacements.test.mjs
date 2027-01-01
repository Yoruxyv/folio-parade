import assert from "node:assert/strict";
import { test, before, after } from "node:test";
import { execFileSync } from "node:child_process";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  existsSync,
} from "node:fs";
import { dirname, resolve, sep, join } from "node:path";
import { tmpdir } from "node:os";
import { chromium } from "playwright";
import { elements } from "./gallery.mjs";
import { registerOwnerBoundaries } from "./owner-boundaries.mjs";
import { registerAccuracyOwners } from "./refine-accuracy.mjs";
import { registerCreativeOwners, checkCreativeOwner } from "./refine-creative.mjs";
import { unzipSync } from "fflate";
import { cases, replaceContent, name, openSentence, paperURL, status } from "./replacements.mjs";

let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => {
  await browser?.close();
});

// Rebuild from the actual downloadable starter. Reuse its npm ci dependencies for CI speed.
async function build(t, slug, paired, customize) {
  const tmp = mkdtempSync(join(tmpdir(), "astro-portfolio-"));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const dir = join(tmp, slug);
  const files = unzipSync(readFileSync("showcase/dist/downloads/" + slug + ".zip"));
  for (const [name, contents] of Object.entries(files)) {
    const parts = name.split("/");
    assert.ok(parts[0] === slug && !/[\\:]/.test(name) &&
      parts.every(part => part && ![".", "..", "node_modules", "dist"].includes(part)),
      "Unexpected archive path " + name);
    const dest = resolve(tmp, name);
    assert.ok(dest.startsWith(dir + sep));
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, contents, { flag: "wx" });
  }
  symlinkSync(resolve("templates", slug, "node_modules"), join(dir, "node_modules"), "junction");
  if (cases[slug] && paired !== "expanded") await replaceContent(dir, slug, paired);
  else assert.ok(customize, "Provide the owner fixture for " + slug);
  await customize?.(dir);
  // Exercise the downloaded profile even when the parent is testing a hosted build.
  const env = { ...process.env, ASTRO_BASE: "/", ASTRO_TELEMETRY_DISABLED: "1" };
  for (const key of ["SITE_URL", "PUBLIC_REPOSITORY_URL", "PUBLIC_SOURCE_REF", "PUBLIC_SOURCE_LINKS", "P4_OWNER", "P4_COUNT"])
    delete env[key];
  try {
    execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build"], {
      cwd: dir, env, stdio: "pipe",
    });
  } catch (error) {
    throw new Error(slug + " owner build failed: " + error.message, { cause: error });
  }
  const dist = join(dir, "dist");
  const errorPage = [...elements(readFileSync(join(dist, "404.html"), "utf8"))];
  assert.ok(errorPage.some(t => t.name === "robots" && t.content === "noindex"), slug);
  assert.ok(errorPage.some(t => t.tag === "a" && t.href === "/"), slug + " recovery link");
  return dist;
}

async function visit(t, dist, options = {}) {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
    ...options,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(4000);
  await page.route("**/*", (r) => {
    const url = new URL(r.request().url());
    const file = resolve(
      dist,
      "." + decodeURIComponent(url.pathname) + (url.pathname.endsWith("/") ? "index.html" : ""),
    );
    if (url.origin !== "http://localhost" || !file.startsWith(dist + sep) || !existsSync(file)) {
      errors.push(url.href);
      return r.abort();
    }
    return r.fulfill({ path: file });
  });
  try {
    await page.goto("http://localhost/");
  } catch (cause) {
    const frames = page.frames().map(frame => frame.url()).join(", ");
    throw new Error(`Owner navigation failed (frames: ${frames}, missing: ${errors.join(", ")})`, { cause });
  }
  return page;
}

async function layout(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images, (img) => {
        img.loading = "eager";
        return img.decode();
      }),
    );
  });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  assert.equal(await page.locator("h1").count(), 1);
}

const absent = {
  switchback: ".map, .pin, .switch, .levels",
  footfall: ".texture, audio, .source a, button, [role=status]",
  selvedge: ".peek, .index nav, .features",
  "half-past": ".service a, .place summary, .pastry img",
  counterform: "#weight, details, img",
  trestle: "figure, .states, .sizes, a.finish, details",
  looseleaf: "#campus,[aria-controls=campus],.record nav",
  daymark: "[data-select],.meadow,.local,.cover,#about",
  estuary: "#field, .lagoon, .tide, a[href='#field'], figure",
  bitfield: "#history, a[href='#history']",
  northfall: ".stage,dialog,.rail",
  sill: ".entries button,.mount, .draft,.atelier,#pavilion",
  "jam-parade": ".filters, article img,dialog img,.rink,.pip",
  "second-edition": "#more,.lead,#author img",
  overprint: ".print,#work button",
  noctilume: "nav button",
};

for (const slug of Object.keys(cases)) {
  test(slug + " accepts one record, a long name and absent optional content", async (t) => {
    const page = await visit(t, await build(t, slug, false));
    assert.ok((await page.title()).includes(name));
    for (const width of [1440, 320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await layout(page);
      await checkCreativeOwner(slug, page, width);
      if (slug === "overprint") {
        const work = await page.locator("#editions h2").boundingBox();
        const height = page.viewportSize().height;
        assert.ok(work.y < height / 2 && work.y + work.height < height, "Lead with the text-only case");
        assert.doesNotMatch(await page.locator(".number").innerText(), /plate/i);
      }
      if (slug === "daymark") {
        const cover = page.locator("#work .folio strong");
        assert.ok(await cover.isVisible());
        const project = cases.daymark[2];
        assert.equal(await page.locator(".stage h2").innerText(), project.title);
        assert.equal(await cover.innerText(), project.sections[0].text);
        assert.ok((await page.locator(".facts").innerText()).includes(project.sections[1].text));
        assert.ok(await cover.evaluate((el) => {
          // Italic ink can extend a couple of pixels beyond its line box.
          const style = getComputedStyle(el);
          return parseFloat(style.fontSize) >= 15 && el.clientHeight > 0 &&
            el.scrollHeight - el.clientHeight < parseFloat(style.lineHeight) / 4;
        }));
        const direct = page.locator("#work .direct");
        assert.equal(await direct.getAttribute("href"), "/work/delivery/");
        assert.equal(await page.locator("#work [data-open], dialog").count(), 0);
        if (width < 400) {
          const copy = await direct.boundingBox();
          assert.ok(copy.y + copy.height <= (await page.locator("#work .vision").boundingBox()).y);
        }
      }
    }
    assert.equal(await page.locator(absent[slug]).count(), 0);
    if (slug !== "northfall")
      assert.ok(
        (await page.locator("main").innerText())
          .replace(/\s+/g, " ")
          .toLowerCase()
          .includes((slug === "footfall" ? cases[slug][2].action : cases[slug][2].title).toLowerCase()),
      );
    if (["daymark", "noctilume", "jam-parade"].includes(slug)) {
      await page.setViewportSize({ width: 1440, height: 900 });
      if (slug === "daymark") {
        assert.equal(await page.locator("#work .bar").count(), 0);
        const spread = await page.locator("#work .stage article").boundingBox();
        const copy = await page.locator("#work .open").boundingBox();
        const art = await page.locator("#work .vision").boundingBox();
        assert.ok(spread.width > 1150 && copy.width > 470 && art.width > 600);
        assert.ok(copy.x + copy.width < art.x && copy.y < art.y + art.height);
        assert.ok(art.y < copy.y + copy.height);
        assert.ok(art.x + art.width - copy.x > 1150);
      }
      if (slug === "noctilume") {
        assert.equal(await page.locator(".rail").count(), 0);
        assert.ok((await page.locator(".stage").boundingBox()).width > 1150);
      }
      if (slug === "jam-parade") assert.ok((await page.locator("#art").boundingBox()).height < 810);
      await page.setViewportSize({ width: 390, height: 844 });
    }
    switch (slug) {
      case "switchback": {
        assert.equal(await page.locator(".entry:visible").count(), 2);
        await page.locator('h2 [href="#lift"]').press("Enter");
        await page.waitForURL("**/#lift");
        assert.match(await page.locator("#hall .result").innerText(), /Retest pending/);
        assert.match(await page.locator("#lift .result").innerText(), /clears the corner/);
        await page.goBack();
        assert.equal(await page.locator(".entry:visible").count(), 2);
        break;
      }
      case "footfall": {
        assert.match(await page.locator(".notes").innerText(), /locked door/);
        await page.locator("h2 a").press("Enter");
        await page.waitForURL("**/#take-handle");
        break;
      }
      case "selvedge": {
        assert.ok(await page.locator("#trim").isVisible());
        assert.match(await page.locator(".return").textContent(), /Silhouette/);
        await page.locator("#trim h3 a").press("Enter");
        await page.waitForURL("**/#trim");
        await page.locator(".return").press("Enter");
        assert.ok(await page.locator("#trim").isVisible());
        await page.emulateMedia({ media: "print" });
        assert.match(await page.locator("#trim").innerText(), /stiff tape/);
        break;
      }
      case "half-past": {
        const price = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(27000);
        assert.equal((await page.locator(".dish dd").first().textContent()).trim(), price);
        assert.match(await page.locator(".letterpress").innerText(), /Sourdough/i);
        assert.equal(await page.locator("html").getAttribute("lang"), "id-ID");
        assert.ok(await page.getByRole("button", { name: "Cetak menu" }).isVisible());
        assert.ok(await page.getByRole("link", { name: "Lokasi" }).isVisible());
        await page.emulateMedia({ media: "print" });
        assert.match(await page.locator("#visit").innerText(), /Kunjungi Medan/i);
        assert.match(await page.locator("#visit .note").innerText(), /Menu ditinjau.*Kafe fiktif/i);
        assert.ok(await page.locator(".dish dd").first().isVisible());
        await page.emulateMedia({ media: "screen" });
        assert.equal((await page.locator('.seal [href="#lower-arc"]').textContent()).trim(), "✦ HALO MEDAN ✦");
        break;
      }
      case "counterform": {
        assert.equal(await page.locator("#word").inputValue(), "Médan");
        assert.equal(await page.locator("#proofs").getAttribute("lang"), "fr-FR");
        const sample = await page.locator("#proofs").textContent();
        assert.doesNotMatch(sample,/Milano|Roma 25|Rigatoni|Grazie|Affogato/);
        assert.match(sample,/Tisserands/);
        assert.match(sample,/Tartine à la crème/);
        assert.match(sample,/10,30\s*€/);
        assert.ok(await page.locator(".courses p, .ledger p").evaluateAll(rows=>rows.length>=6&&rows.every(row=>row.scrollWidth<=row.clientWidth+1)));
        assert.equal(await page.locator("[data-proof]").count(), 3);
        break;
      }
      case "trestle": {
        assert.match(await page.locator(".summary").innerText(), /Length 900 mm, depth 330 mm, height 410 mm/);
        break;
      }
      case "looseleaf": {
        assert.equal((await page.locator(".seal").textContent()).trim(), "AP");
        assert.equal(await page.locator(".imprint span").textContent(), "AP");
        assert.equal(await page.locator(".seal svg, .imprint b").count(), 0);
        await page.locator("#resume").press("Enter");
        assert.equal(await page.locator(".record section:visible").count(), 1);
        assert.equal(await page.locator("#turn").count(), 0);
        const gap = await page.evaluate(() => {
          const bottom = (s) => document.querySelector(s).getBoundingClientRect().bottom;
          return bottom(".folder") - bottom("#projects");
        });
        assert.ok(gap >= 0 && gap < 80, "single entry should not force a full sheet on screen");
        await layout(page);
        await page.emulateMedia({ media: "print" });
        assert.equal(await page.locator("#projects:visible article").count(), 1);
        assert.equal(await page.locator("#projects a:visible").count(), 1);
        const pdf = await page.pdf({ preferCSSPageSize: true });
        assert.equal(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length, 1);
        assert.ok(pdf.includes(Buffer.from("https://example.org/club")));
        break;
      }
      case "bitfield": {
        const summary = page.locator("summary");
        assert.ok((await summary.boundingBox()).y < (await page.locator("canvas").boundingBox()).y);
        await summary.press("Enter");
        assert.match(await page.locator("details[open]").innerText(), /receipt ID/);
        assert.equal(await page.locator("#insight").isVisible(), false);
        await page.locator("details[open] .inspect").press("Enter");
        const outcome = page.locator("#layers button").last();
        await outcome.waitFor({ state: "visible" });
        assert.equal(await page.locator("#project").textContent(), cases.bitfield[2].title);
        await outcome.press("Enter");
        assert.equal(await outcome.getAttribute("aria-pressed"), "true");
        assert.match(await page.locator("#reading").innerText(), /receipt ID/);
        assert.equal(await page.locator("#interrupt").isVisible(), false);
        assert.equal(await page.locator("#next").count(), 0);
        await layout(page);
        break;
      }
      case "daymark": {
        const open = page.locator(".open");
        assert.ok((await open.innerText()).includes(status));
        assert.equal(await page.locator(".memo, .sequence:visible").count(), 0);
        assert.equal(await open.locator("[data-open]").count(), 0);
        await open.locator(".direct").press("Enter");
        await page.waitForURL("**/work/delivery/");
        assert.ok((await page.locator("main").innerText()).includes(status));
        assert.equal(await page.locator(".frame").count(), 0);
        await layout(page);
        break;
      }
      case "estuary": {
        assert.ok(await page.locator("#papers details").evaluate((detail) => detail.open));
        await page.locator("summary").press("Enter");
        assert.ok(await page.locator(".copy").isHidden());
        await page.locator("summary").press("Enter");
        await page.locator(".copy").press("Enter");
        await page.locator('[role="status"]:not(:empty)').waitFor();
        const copied = await page.evaluate(() => navigator.clipboard.readText());
        assert.equal(copied, (await page.locator("blockquote").textContent()).trim());
        assert.ok(copied.endsWith(" " + paperURL), copied);
        assert.equal(copied.split(paperURL).length, 2);
        break;
      }
      case "jam-parade": {
        const opener = page.locator(".tiles button");
        await opener.press("Enter");
        const mail = new URL(await page.locator("dialog[open] a").getAttribute("href"));
        assert.ok(mail.searchParams.get("subject").includes(cases[slug][2].title));
        assert.match(mail.searchParams.get("body"), /Deadline/);
        await page.keyboard.press("Escape");
        assert.ok(await opener.evaluate((el) => document.activeElement === el));
        break;
      }
      case "second-edition": {
        assert.equal((await page.locator(".excerpt").textContent()).trim(), openSentence);
        await page.locator("#feature a").press("Enter");
        await page.locator(".permalink").click();
        await page.waitForURL("**/essays/waiting/");
        assert.match(await page.locator("article").innerText(), /walked home/);
        await page.locator(".size").press("Enter");
        await layout(page);
        break;
      }
      case "noctilume": {
        const lamp = page.frameLocator("iframe").getByRole("checkbox");
        await lamp.check();
        assert.ok(await lamp.isChecked());
        assert.equal(
          await page.locator(".actions a").last().getAttribute("href"),
          "https://example.org/station",
        );
        break;
      }
    }
  });
}

const images = {
  daymark: ".stage .frame",
  northfall: ".mount img",
  sill: ".mount img",
  "jam-parade": ".tiles img",
  overprint: ".print a:first-of-type img",
};
for (const [slug, selector] of Object.entries(images)) {
  test(slug + " preserves portrait and landscape work in its primary view", async (t) => {
    const page = await visit(t, await build(t, slug, true));
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await layout(page);
      for (let i = 0; i < 2; i++) {
        const pick = { daymark: "[data-select]", northfall: ".thumbs button", sill: ".entries button" }[
          slug
        ];
        if (pick) await page.locator(pick).nth(i).press("Enter");
        const img = page.locator(selector).nth(i);
        await img.waitFor();
        const shape = await img.evaluate((el) => [
          el.naturalWidth < el.naturalHeight,
          getComputedStyle(el).objectFit,
          el.clientWidth > 0 && el.clientHeight > 0,
        ]);
        assert.deepEqual(shape, [i === 0, "contain", true]);
        if (slug === "northfall" && i === 0 && width === 1440) {
          const print = await img.boundingBox();
          const caption = await page.locator("article:visible .caption").boundingBox();
          assert.ok(print.height > 490 && print.width < print.height);
          assert.ok(caption.x > print.x + print.width);
        }
        if (slug === "daymark") {
          const [size, ratio] = await img.evaluate((el) => [
            Math.min(el.clientWidth, el.clientHeight),
            (el.clientWidth * el.naturalHeight) / (el.clientHeight * el.naturalWidth),
          ]);
          assert.ok(size > 75, "The image must have visible content inside its frame");
          assert.ok(Math.abs(1 - ratio) < 0.03, "The frame should follow the source aspect ratio");
        }
        if (slug === "jam-parade" && i === 0 && width <= 390) {
          const painted = await img.evaluate((el) =>
            Math.min(el.clientWidth, (el.clientHeight * el.naturalWidth) / el.naturalHeight),
          );
          assert.ok(painted > width * 0.45);
        }
        if (slug === "sill" || slug === "overprint")
          assert.ok(await img.evaluate((el) => el.closest("a").href === el.src));
      }
    }
  });
}

test("noctilume supports an external experiment without loading an embedded study", async (t) => {
  const url = "https://example.org/experiment";
  const dist = await build(t, "noctilume", false, (dir) => {
    const study = { ...cases.noctilume[2], year: "2026", file: "", source: "", demo: url };
    writeFileSync(join(dir, "src/data/studies.ts"), "export const studies = " + JSON.stringify([study]));
  });
  const page = await visit(t, dist);
  assert.equal(await page.locator("iframe, .surface, nav button").count(), 0);
  assert.equal(await page.locator(".actions a").getAttribute("href"), url);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await layout(page);
    await checkCreativeOwner("noctilume", page, width);
  }
});

// When every entry omits the same optional field, a static build can succeed
// even if Astro reports missing properties on the inferred record type.
for (const slug of ["bitfield", "noctilume"]) {
  test(slug + " type-checks when every project omits optional links", async (t) => {
    const [key, , example] = cases[slug];
    const record = { ...example, year: "2026" };
    delete record.source;
    if (slug === "noctilume") {
      delete record.file;
      record.demo = "https://example.org/sketch";
    } else {
      delete record.demo;
    }
    const dist = await build(t, slug, false, (dir) => {
      const file = join(dir, "src/data", key + ".ts");
      writeFileSync(file, "export const " + key + " = " + JSON.stringify([record]));
      execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "check"], {
        cwd: dir, stdio: "inherit",
      });
    });
    const page = await visit(t, dist);
    if (slug === "noctilume") {
      assert.equal(await page.locator(".actions a").count(), 1);
      assert.equal(await page.locator(".actions a").getAttribute("href"), record.demo);
    } else {
      assert.equal(await page.getByRole("link", { name: /Source code|Live demo/, includeHidden: true }).count(), 0);
    }
  });
}

function updateRows(dir, name, change) {
  const file = join(dir, "src/data/" + name + ".ts");
  const data = JSON.parse(readFileSync(file, "utf8").split(" = ")[1]);
  writeFileSync(file, "export const " + name + " = " + JSON.stringify(change(data)));
}
test("Daymark previews the alternative when both opening facts fit on the desk", async (t) => {
  const alternative = { heading: "Rejected approach", text: "A shared note sent visitors to the wrong door." };
  const dist = await build(t, "daymark", false, (dir) =>
    updateRows(dir, "projects", ([a]) => [{ ...a, sections: [...a.sections, alternative] }]),
  );
  const page = await visit(t, dist);
  await page.setViewportSize({ width: 320, height: 740 });
  await layout(page);
  const [problem, decision] = cases.daymark[2].sections;
  assert.equal(await page.locator(".folio strong").innerText(), problem.text);
  assert.deepEqual(await page.locator(".facts > span:visible > span:last-child").allInnerTexts(), [decision.text]);
  assert.equal(await page.locator(".sequence:visible").count(), 0);
  await page.locator("[data-open]").press("Enter");
  assert.deepEqual(await page.locator("dialog[open] h3").allTextContents(), [alternative.heading]);
  assert.ok((await page.locator("dialog[open]").innerText()).includes(alternative.text));
  await page.locator(".permalink").click();
  await page.waitForURL("**/work/delivery/");
  assert.equal(await page.locator("main h2").count(), 3);
});

test("Bitfield can lead with the first build and omit the model entirely", async (t) => {
  const dist = await build(t, "bitfield", false, (dir) =>
    updateRows(dir, "profile", (p) => ({ ...p, showModel: false })),
  );
  const page = await visit(t, dist);
  assert.equal(await page.locator("canvas, #explore, .inspect, #sample, #instrument").count(), 0);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await layout(page);
    assert.match(await page.locator("details[open]").innerText(), /original receipt ID/);
  }
  const name = await page.locator("h1").boundingBox();
  const work = await page.locator("#builds").boundingBox();
  assert.ok(work.x >= name.x + name.width && work.y < name.y + name.height);
  await page.locator("summary").press("Enter");
  assert.equal(await page.locator("details[open]").count(), 0);
});

// Rebuild the actual ZIPs. The first name starts with a non-BMP character and
// the second with a decomposed accent. Neither initial fits in one UTF-16 unit.
for (const [slug, selector, setup] of [
  ["bitfield", "header .brand"],
  ["jam-parade", "header .mark"],
  ["estuary", "header b"],
  ["screen-test", "header .mark", "delete profile.logo"],
  ["photo-finish", "a.signature"],
  ["field-glass", "#bookplate text", "delete portfolio.specimen"],
]) {
  test(slug + " preserves whole characters in the owner's initials", async (t) => {
    const dist = await build(t, slug, false, (dir) => {
      const key = ["field-glass", "photo-finish"].includes(slug) ? "portfolio" : "profile";
      const path = join(dir, "src", "data", key + ".ts");
      const owner = (slug === "estuary" ? "Dr. " : "") + "𠮷野 E\u0301loise";
      writeFileSync(path, "\n" + key + ".name = " + JSON.stringify(owner) + ";\n" + (setup ?? "") + "\n", { flag: "a" });
    });
    const page = await visit(t, dist);
    const mark = await page.locator(selector).first().textContent();
    assert.equal(mark.trim().split(" / ")[0].normalize("NFC"), "𠮷É");
  });
}

test("Fold Distance sorts edited dates and omits selectors for a fixed pair", async t => {
  const dist = await build(t, "fold-distance", false, dir => {
    const file = join(dir, "src/data/portfolio.ts");
    const schema = readFileSync(file, "utf8").split("export const portfolio")[0];
    const entries = [2033, 2018, 2024, 2029, 2015].map((year, i) => ({
      id: "journal-" + i, year, topic: i < 3 ? "Transport" : "Paper",
      name: "Dispatch " + year + " with a long replacement title",
      title: "Observation " + year, context: "A route", decision: "Walk", trade: "Time", proof: "Map",
    }));
    const profile = { name: "Asa", role: "Planner", email: "asa@example.org", headline: "Travel",
      subject: "notes", intro: "Route studies", about: "Planning", entries };
    writeFileSync(file, schema + "export const portfolio: Portfolio = " + JSON.stringify(profile));
  });
  const page = await visit(t, dist, { viewport: { width: 320, height: 720 } });
  const topic = page.locator("#group");
  assert.match(await page.locator("#selection").innerText(), /2018.*2033/);
  await topic.selectOption({ label: "Paper" });
  assert.equal(await page.locator(".picks select:visible").count(), 1);
  assert.match(await page.locator("#selection").innerText(), /2015.*2029/);
  await page.locator("#fold").press("Enter");
  assert.equal(await page.locator("#pair h2").count(), 2);
  await topic.selectOption({ label: "Transport" });
  assert.equal(await page.locator(".picks select:visible").count(), 3);
  assert.ok(await page.locator("#compare").isHidden());
  await layout(page);
});

test("Pocket Borough links similar shop names to distinct directory numbers", async t => {
  const titles = ["Community library reservation calendar", "Community library borrowing history"];
  const dist = await build(t, "pocket-borough", false, dir => {
    const projects = titles.map((title, i) => ({
      id: ["calendar", "history"][i], title, summary: "A library tool",
      contribution: "I built the report.", example: "January loans",
    }));
    const owner = { name: "Li Wu", role: "Librarian", email: "li@example.org", projects };
    const file = join(dir, "src/profile.ts");
    const schema = readFileSync(file, "utf8").split("export const profile")[0];
    writeFileSync(file, schema + "export const profile: Portfolio = " + JSON.stringify(owner));
  });
  const page = await visit(t, dist);
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [i, title] of titles.entries()) {
    if (i) await page.locator("[data-next]").press("Enter");
    const shop = page.locator("[data-shop][aria-current]");
    assert.ok((await shop.getAttribute("aria-label")).includes((i + 1) + ". " + title));
    const number = shop.locator(".number");
    assert.ok(await number.isVisible());
    assert.equal(await number.innerText(), (i + 1) + ".");
    const visits = page.locator("#projects [data-visit]");
    assert.equal(await visits.count(), titles.length);
    assert.ok(await visits.nth(i).isHidden());
    assert.ok(await visits.nth(1 - i).isVisible());
    assert.equal(await page.locator("#projects h3").nth(i).innerText(), (i + 1) + ". " + title);
    assert.equal(await page.locator(".preview:not([hidden]) h2").innerText(), title);
  }
});

test("Dailies omits unused Umbra media and prints the owner's fractional cuts accurately", async (t) => {
  const dist = await build(t, "dailies", false, (dir) => {
    const assets = join(dir, "public/assets");
    writeFileSync(join(assets, "shore.webp"), readFileSync(join(assets, "f0.webp")));
    const reel = {
      slug: "shore", title: "Shore", role: "Lighting", poster: "shore.webp",
      description: "A still from the edit.",
      shots: [
        { slug: "cloud", name: "Cloud", mine: "Lit the cloud.", supplied: "Plate" },
        { slug: "land", name: "Land", mine: "Added shadows.", supplied: "Plate", range: [1.2, 3.3] },
      ],
    };
    writeFileSync(join(assets, "owner.webm"), readFileSync(join(assets, "umbra.webm")));
    const film = { ...reel, slug: "film", alternate: "owner.webm" };
    writeFileSync(join(dir, "src/data/reels.ts"), "export const reels = " + JSON.stringify([reel, film]));
  });
  for (const file of ["umbra.mp4", "umbra.webm", "f0.webp"]) {
    assert.equal(existsSync(join(dist, "assets", file)), false);
    assert.ok(existsSync(join(dist, "../public/assets", file)));
  }
  const page = await visit(t, dist);
  assert.equal(await page.locator("video").count(), 0);
  assert.equal(await page.locator(".frame img").getAttribute("src"), "/assets/shore.webp");
  assert.match(await page.locator("article:visible").innerText(), /Lit the cloud/);
  await page.locator('nav a[href="#shot-land"]').press("Enter");
  await page.locator("#shot-land:visible").waitFor();
  assert.equal(await page.locator("#shot-land small").innerText(), "00:01.2 – 00:03.3");
  await page.locator('a[href="/breakdown/shore/"]').first().click();
  await page.waitForURL("**/breakdown/shore/");
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator("#shot-land small").innerText(), "00:01.2 – 00:03.3");
  assert.match(await page.locator("#shot-cloud").innerText(), /Lit the cloud/);
  await page.emulateMedia({ media: "screen" });
  await page.goto("http://localhost/film/#shot-land");
  await page.waitForFunction(() => {
    const v = document.querySelector("video");
    return v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime - 1.2) < 0.01;
  });
  assert.equal(await page.getByRole("status").textContent(), "");
});

test("Daymark preserves long note access and project navigation on a crowded desk", async (t) => {
  const explanation = "I tested the instructions again with two households. ".repeat(12).trim();
  const page = await visit(
    t,
    await build(t, "daymark", false, (dir) =>
      updateRows(dir, "projects", ([a]) =>
        Array.from({ length: 6 }, (_, i) => ({
          ...a,
          slug: "delivery-" + i,
          title: i ? "Delivery test " + i : a.title,
          sections: [
            { heading: "The original problem", text: a.sections[0].text },
            { heading: "What I tried instead", text: explanation },
          ],
        })),
      ),
    ),
  );
  await page.setViewportSize({ width: 320, height: 730 });
  await layout(page);
  const projects = page.locator("[data-select]");
  assert.equal(await projects.count(), 6);
  for (const i of [5, 0]) {
    await projects.nth(i).press("Enter");
    const active = page.locator(".stage article:visible");
    assert.equal(await active.locator(".direct").getAttribute("href"), "/work/delivery-" + i + "/");
    await active.locator(".sequence button").last().press("Enter");
    const note = active.locator('.memo[aria-hidden="false"] p');
    assert.equal(await note.innerText(), explanation);
    await active.locator(".sequence button").first().focus();
    await page.keyboard.press("Shift+Tab");
    assert.ok(await note.evaluate((el) => document.activeElement === el));
    await page.keyboard.press("End");
    await page.waitForFunction(() => document.activeElement.scrollTop > 0);
    await layout(page);
  }
});
test("An explicitly enabled ink proof is reversible and preserves its source", async (t) => {
  const p = await visit(
    t,
    await build(t, "overprint", true, (dir) =>
      updateRows(dir, "projects", (rows) => {
        rows[0].experimentalInk = true;
        return rows;
      }),
    ),
  );
  assert.equal(await p.locator(".pull").count(), 1);
  const plate = p.locator(".print").first(),
    pull = plate.locator(".pull"),
    range = plate.locator("input"),
    href = () => plate.locator("a").first().getAttribute("href");
  const before = await href();
  await pull.press("Enter");
  assert.equal(await range.inputValue(), "100");
  await pull.press("Enter");
  assert.equal(await range.inputValue(), "0");
  await range.press("ArrowRight");
  assert.equal(await range.inputValue(), "1");
  assert.equal(await href(), before);
});

test("Second Edition limits a 24-piece archive to four readers and sorts the remaining titles", async (t) => {
  const page = await visit(
    t,
    await build(t, "second-edition", false, (dir) =>
      updateRows(dir, "essays", ([lead]) =>
        Array.from({ length: 24 }, (_, i) => ({
          ...lead,
          title: "Essay " + (i + 1),
          date: "July " + (1990 + i),
          slug: "work-" + i,
        })),
      ),
    ),
  );
  assert.equal(await page.locator(".shelves a").count(), 3);
  assert.equal(await page.locator("dialog").count(), 4);
  assert.equal(await page.locator(".backlist a").count(), 20);
  assert.equal(await page.locator(".backlist .piece").first().innerText(), "Essay 24");
  await page.setViewportSize({ width: 320, height: 750 });
  await layout(page);
  await page.locator(".backlist a").first().press("Enter");
  await page.waitForURL("**/essays/work-23/");
  assert.equal(await page.locator("h1").innerText(), "Essay 24");
});
test("A drawing and contribution work without enabling the Sill demo pavilion", async (t) => {
  const page = await visit(
    t,
    await build(t, "sill", true, (dir) => {
      updateRows(dir, "profile", (p) => ({ ...p, showModel: "sample" }));
      updateRows(dir, "spaces", ([a, b]) => [
        {
          ...a,
          drawing: { image: b.image, alt: "Drawing fixture", caption: "Section B" },
          role: "Measured survey",
        },
      ]);
    }),
  );
  assert.equal(await page.locator(".atelier").count(), 0);
  assert.match(await page.locator(".role").innerText(), /Measured survey/);
  for (const n of [1, 0, 1]) {
    await page.locator(".sheets button").nth(n).press("Enter");
    assert.equal(
      await page.locator(".mount:visible").getAttribute("data-plate"),
      n ? "Drawing" : "Photograph",
    );
    assert.ok(
      await page.locator(".mount:visible img").evaluate((el) => el.src === el.closest("a").href),
    );
    await layout(page);
  }
});
test("A custom mascot stays static when the awning is off", async (t) => {
  const page = await visit(
    t,
    await build(t, "jam-parade", true, (dir) => {
      updateRows(dir, "artworks", rows => rows.concat(rows, rows));
      updateRows(dir, "profile", (p) => ({
        ...p,
        showMascot: true,
        showAwning: false,
        mascot: "bitfield-mobile.webp",
      })); },
    ),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".filters button").last().click();
  assert.equal(await page.locator(".custom").evaluate((i) => i.getAnimations().length), 0);
  assert.equal(await page.locator("svg.pip").count(), 0);
  assert.equal(
    await page.locator("#art").evaluate((el) => getComputedStyle(el).backgroundImage),
    "none",
  );
});
test("Estuary separates a DOI from its publisher and skips unavailable destinations", async (t) => {
  const p = await visit(
    t,
    await build(t, "estuary", false, (dir) =>
      updateRows(dir, "papers", ([a]) =>
        Array.from({ length: 6 }, (_, i) => ({
          ...a,
          slug: "rain-" + i,
          year: String(2026 - (i % 3)),
          doi: "https://doi.org/10.0000/test-fixture",
          code: "https://example.org/code",
          dataset: "https://example.org/data",
          bibliography: "https://example.org/reference.bib",
          url: i ? "  " : a.url,
        })),
      ),
    ),
  );
  assert.equal(await p.locator(".register a").count(), 3);
  assert.equal(await p.locator(".resources a").count(), 25);
  assert.equal(
    await p.locator("#paper-rain-0 .resources a").first().getAttribute("href"),
    "https://doi.org/10.0000/test-fixture",
  );
  await p.locator(".register a").last().press("Enter");
  assert.ok(p.url().endsWith("#paper-rain-2"));
  await p.locator("#paper-rain-2 summary").press("Enter");
  await p.locator("#paper-rain-2 .copy").press("Enter");
  await p.locator("#paper-rain-2 [role=status]:not(:empty)").waitFor();
  const copied = await p.evaluate(() => navigator.clipboard.readText());
  assert.equal(copied.split("https://doi.org/").length, 2);
  assert.ok(copied.endsWith("https://doi.org/10.0000/test-fixture"));
});
test("Replacing Relaybox keeps the evidence links and drops its example even if its tag remains", async (t) => {
  const p = await visit(
    t,
    await build(t, "bitfield", false, (dir) =>
      updateRows(dir, "projects", ([a]) => [
        {
          ...a,
          example: "receipt-queue",
          source: "https://example.org/src",
          demo: "https://example.org/demo",
        },
      ]),
    ),
  );
  await p.locator("#explore").press("Enter");
  assert.equal(await p.locator("#sample:visible").count(), 0);
  assert.deepEqual(await p.locator(".references a").evaluateAll((nodes) => nodes.map((a) => a.href)), [
    "https://example.org/src",
    "https://example.org/demo",
  ]);
  await layout(p);
});

test("Trestle falls back to one reference photo for missing size and extension images",async t=>{
  const dist=await build(t,"trestle",false,dir=>{
    writeFileSync(join(dir,"src/data/pieces.ts"),"export const pieces="+JSON.stringify([{
      id:"elm",title:"Elm desk",material:"Elm",description:"A narrow writing desk",
      image:{file:"bench.webp",alt:"Example reference",caption:"Reference only"},
      variants:[{id:"a",title:"Compact",unit:"cm",length:120,extended:150,depth:80,height:70,
        finishes:[{id:"oil",name:"Oil"},{id:"wax",name:"Wax",image:{file:"absent.jpg",alt:"Wax",caption:"Missing"},extendedImage:{file:"none.jpg",alt:"Open",caption:"Missing"}}]}]
    }]));
  });
  const p=await visit(t,dist);
  await p.locator(".finish").last().click();
  await p.locator("[data-view=extended]").click();
  assert.match(await p.locator(".summary").innerText(),/Wax.*150/);
  assert.equal(await p.locator("figcaption span").innerText(),"Reference only");
  assert.match(await p.locator("figcaption strong").innerText(), /Selected finish may differ/i);
  assert.match(await p.locator(".inspect").getAttribute("href"),/bench.webp$/);
  await layout(p);
});

registerCreativeOwners(build, visit);
registerAccuracyOwners(build, visit, layout);
registerOwnerBoundaries(build, visit);

test("Selvedge names the material destination when a garment has no image", async (t) => {
  const dist = await build(t, "selvedge", false, (dir) => {
    const study = { ...cases.selvedge[2], hero: undefined };
    writeFileSync(join(dir, "src/data/looks.ts"), "export const looks = " + JSON.stringify([study]));
  });
  const p = await visit(t, dist);
  await p.setViewportSize({ width: 360, height: 680 });
  await p.getByRole("link", { name: /Material/ }).press("Enter");
  await p.waitForURL("**/#silhouette");
  assert.match(await p.locator("#silhouette").textContent(), /Silk/);
  assert.match(await p.locator(".made").textContent(), /Madame Elise/);
  await layout(p);
});

test("Load-in carries a spoken roster, role and enquiry through to the advance", async (t) => {
  const act = "The Long Weekend Trio";
  const dist = await build(t, "load-in", false, (dir) => {
    const solo = {
      slug: "poet", format: "Solo reading", occasion: "For libraries", duration: "25 min",
      lineup: ["One reader"], needs: ["One wired microphone"], provides: ["Reading copy"],
      updated: "20 Nov 2026",
    };
    const sets = [
      solo,
      { ...solo, slug: "talk", format: "Talk", lineup: ["Lima"], role: { one: "speaker", many: "speakers" } },
      { ...solo, slug: "panel", format: "Panel", lineup: ["Ana", "Rui"], role: { one: "speaker", many: "speakers" } },
    ];
    writeFileSync(join(dir, "src/data/sets.ts"), "export const sets = " + JSON.stringify(sets));
    const file = join(dir, "src/data/profile.ts");
    writeFileSync(file, readFileSync(file, "utf8").replace("OFF BEAT", act).replace("bass.svg", ""));
  });
  const p = await visit(t, dist);
  await p.setViewportSize({ width: 1440, height: 900 });
  await layout(p);
  const name = p.getByRole("heading", { name: act });
  assert.ok(await name.evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight));
  await p.setViewportSize({ width: 320, height: 740 });
  for (const [slug, format, count, roster] of [
    ["poet", "Solo reading", "01 person", "One reader"],
    ["talk", "Talk", "01 speaker", "Lima"],
    ["panel", "Panel", "02 speakers", "Ana / Rui"],
  ]) {
    await p.goto("http://localhost/" + slug + "/");
    await layout(p);
    assert.equal(await p.locator(".runtime span").textContent(), count);
    assert.equal((await p.locator(".bill li").allTextContents()).join(" / "), roster);
    const address = new URL(await p.locator(".ask").getAttribute("href"));
    assert.equal(address.searchParams.get("subject"), act + " / " + format);
    await p.locator(".links a").last().press("Enter");
    await p.waitForURL("**/advance/" + slug + "/");
    assert.ok((await p.locator("main").textContent()).includes(count + " · " + roster));
    assert.match(await p.locator("main").textContent(), /One wired microphone/);
    await layout(p);
  }
});

// Exercise the optional controls with enough real plates to enable them.
async function expanded(t, slug, data) {
  return build(t, slug, "expanded", dir => {
    const file = join(dir, "src/data/" + data + ".ts");
    writeFileSync(file, readFileSync(file, "utf8") + "\n" + data + ".push(..." + data + ");\n");
  });
}
async function largeWall(t, width, hasTouch = false) {
  return visit(t, await expanded(t, "jam-parade", "artworks"), {
    viewport: { width, height: 844 }, hasTouch, reducedMotion: "no-preference",
  });
}
test("Overprint retains both links in list mode on a larger archive", async t => {
  const p = await visit(t, await expanded(t, "overprint", "projects"));
  await p.locator("#list").press("Enter");
  for (const row of await p.locator("article").all()) {
    const source = await row.locator(".originals a").first().getAttribute("href");
    assert.ok(await row.locator(".originals a").first().isVisible());
    assert.equal(source, await row.locator(".bed img").evaluate((n) => new URL(n.src).pathname));
  }
});
test("Jam Parade can change categories rapidly and reopen a matching print", async (t) => {
  const p = await largeWall(t, 390);
  const controls = p.locator(".filters button");
  for (const i of [1, 0, 2]) await controls.nth(i).press("Enter");
  const tile = p.locator(".tiles article:visible").first();
  assert.equal(await tile.getAttribute("data-kind"), await controls.nth(2).textContent());
  await tile.locator("button").press("Enter");
  await p.locator("dialog[open] .commission").waitFor();
  await p.keyboard.press("Escape");
  await layout(p);
});

test("Jam Parade skates across the sign on each filter change and respects reduced motion", async (t) => {
  const page = await largeWall(t, 1440);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const run = await page.evaluate(async () => {
      await document.fonts.ready;
      const [, posters, editorial] = document.querySelectorAll(".filters button");
      const dog = () => document.querySelector(".pip");
      const x = () => dog().getBoundingClientRect().left;
      const home = document.querySelector(".rink").getBoundingClientRect().left;
      posters.click();
      const skate = dog().getAnimations()[0];
      skate.pause();
      const track = [];
      for (let ms = 0; ms <= 1500; ms += 25) {
        skate.currentTime = ms;
        track.push(x());
      }
      // Switching again partway through a pass must still use the resting position.
      skate.currentTime = 660;
      editorial.click();
      const replay = dog().getAnimations();
      const spinning = dog().querySelector(".wheel").getAnimations().length > 0;
      replay[0].finish();
      return { home, track, count: replay.length, spinning, end: x() };
    });
    assert.ok(Math.max(...run.track) > width - 2, "The dog exits on the right");
    assert.ok(Math.min(...run.track) < 0, "The dog enters from the left");
    assert.equal(run.count, 1);
    assert.ok(run.spinning);
    assert.ok(Math.abs(run.end - run.home) < 1);
    await layout(page);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".filters button").first().press("Enter");
  assert.equal(
    await page.locator(".pip").evaluate((el) => el.getAnimations({ subtree: true }).length),
    0,
  );
  assert.equal(await page.locator(".tiles article[hidden]").count(), 0);
});

test("Each Jam Parade category replays the approved full skate from rest on touch", async (t) => {
  const p = await largeWall(t, 390, true);
  for (const index of [0, 0, 2, 2, 1, 1, 0]) {
    await p.locator(".filters button").nth(index).tap();
    assert.ok(
      await p.evaluate((i) => {
        const pip = document.querySelector(".pip"),
          moves = pip.getAnimations();
        const active = document.querySelectorAll(".filters button")[i].getAttribute("aria-pressed");
        return (
          active === "true" &&
          moves.length === 1 &&
          moves[0].effect.getTiming().duration === 1500 &&
          [".wheel", ".push", ".scarf", ".tail", ".ear"].every(
            (s) => pip.querySelector(s).getAnimations().length > 0,
          )
        );
      }, index),
    );
  }
});
