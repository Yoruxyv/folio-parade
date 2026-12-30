import assert from "node:assert/strict";
import { appendFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

export function registerCreative(visit, checkPage) {
  test("Starter pages keep content in place during startup and show all work if scripts fail", async t => {
    const p = await visit(t, "/demos/bitfield/", 390);
    const origin = new URL(p.url()).origin;
    let gate;
    // Delay the first module without changing the order of inline and external scripts.
    await p.route("**/pending.mjs", async route => {
      await gate.promise;
      await route.fulfill({ contentType: "text/javascript", body: "" });
    });
    await p.route("**/demos/*/", async route => {
      const response = await route.fetch();
      const html = await response.text();
      const body = gate
        ? html.replace("</head>", '<script type="module" src="/pending.mjs"></script></head>')
        : html.replaceAll('<script type="module"', '<script type="text/plain"');
      await route.fulfill({ response, body });
    });
    for (const [slug, width, anchor, fallback, count, dimension = "top"] of [
      ["bitfield", 390, "#builds", "summary", 3],
      ["noctilume", 1440, "footer", ".actions a", 3],
      ["northfall", 390, "#photographer", ".original", 3],
      ["first-run", 390, "[data-initial] .strip", "article", 6],
      ["switchback", 1024, ".entry", ".entry", 3],
      ["gutter", 1024, ".book figure", "figure", 6, "width"],
      ["breathing-room", 1440, ".word", ".verb:disabled", 3, "height"],
    ]) {
      const url = origin + "/demos/" + slug + "/";
      await p.setViewportSize({ width, height: 844 });
      gate = Promise.withResolvers();
      const measure = () => p.locator(anchor).first().evaluate(async (el, key) => {
        await document.fonts.ready;
        return el.getBoundingClientRect()[key];
      }, dimension);
      let before;
      try {
        await p.goto(url, { waitUntil: "commit" });
        await p.waitForFunction(() => document.readyState === "interactive" &&
          [...document.querySelectorAll('link[rel="stylesheet"]')].every(link => link.sheet));
        before = await measure();
      } finally {
        gate.resolve();
      }
      await p.waitForLoadState("load");
      const after = await measure();
      // The Northfall link becomes a button two pixels shorter on phones.
      assert.ok(Math.abs(after - before) <= 2, slug + " moved from " + before + " to " + after);
      gate = null;
      await p.reload();
      assert.equal(await p.locator(fallback + ":visible").count(), count, slug);
    }
  });

  for (const [slug, selector] of [["switchback", ".map"], ["field-glass", ".original"]]) {
    test(slug + " reserves the image ratio before decode", async t => {
      const p = await visit(t, "/demos/" + slug + "/");
      const [declared, actual] = await p.locator(selector).evaluate(async img => {
        await img.decode();
        return [
          Number(img.getAttribute("width")) / Number(img.getAttribute("height")),
          img.naturalWidth / img.naturalHeight,
        ];
      });
      assert.ok(Math.abs(declared - actual) < 0.01, slug + " needs the source aspect ratio");
    });
  }

  test("Noctilume draws only the final fold when a drag ends with Pause", async t => {
    const p = await visit(t, "/demos/noctilume/assets/light-study.html", 390, "no-preference");
    await p.waitForFunction(() => document.querySelector("#phase").textContent);
    const result = await p.locator("canvas").evaluate(canvas => {
      const ctx = canvas.getContext("2d");
      const paint = ctx.putImageData.bind(ctx);
      let draws = 0;
      ctx.putImageData = (...args) => {
        draws++;
        paint(...args);
      };
      // Several samples in the same task cannot be presented as separate frames.
      const fold = document.querySelector("#fold");
      for (const value of [20, 60, 90]) {
        fold.value = String(value);
        fold.dispatchEvent(new Event("input"));
      }
      document.querySelector("#play").click();
      delete ctx.putImageData;
      const held = canvas.toDataURL();
      // A manual update in the paused state must reproduce the held frame.
      fold.dispatchEvent(new Event("input"));
      return { draws, matches: held === canvas.toDataURL(), label: document.querySelector("output").value };
    });
    assert.deepEqual(result, { draws: 1, matches: true, label: "90" });
  });

  test("Sill identifies its independent pavilion before opening it on either plate", async t => {
    const p = await visit(t, "/demos/sill/", 390);
    for (const width of [390, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      for (const title of ["Harbor House", "Cedar Retreat"]) {
        await p.locator(".entries button").filter({ hasText: title }).press("Enter");
        assert.equal(await p.locator("figure:visible h2").innerText(), title);
        const practice = p.getByRole("region", { name: "Practice", exact: true });
        assert.match(await practice.locator(".study:visible").innerText(), /separate from the listed spaces/);
        assert.ok(await practice.getByRole("button", { name: /Open model/ }).isVisible());
        assert.equal(await p.locator("figure .study, #pavilion[open]").count(), 0);
      }
    }
    await checkPage(p);
  });

  test("Switchback reveals the unmarked image without losing the route or revision", async t => {
    const p = await visit(t, "/demos/switchback/", 320);
    await p.locator('.pin[href="#crossing"]').press("Enter");
    await p.locator("#crossing .entry:visible").waitFor();
    await p.getByRole("button", { name: "Hide pins" }).press("Enter");
    await p.getByRole("button", { name: "Before" }).press("Enter");
    assert.equal(await p.locator(".pin:visible").count(), 0);
    assert.equal(await p.locator(".original").getAttribute("href"), await p.locator(".map").getAttribute("src"));
    assert.match(await p.locator(".original").getAttribute("href"), /first\.svg$/);
    assert.ok(await p.locator("#crossing .entry").isVisible());
    await p.locator('h2 a[href="#signal"]').press("Enter");
    await p.locator("#signal .entry:visible").waitFor();
    await p.getByRole("button", { name: "Show pins" }).press("Enter");
    assert.equal(await p.locator('.pin[aria-current="location"]:visible').getAttribute("href"), "#signal");
    await checkPage(p);
  });
}

export async function checkCreativeOwner(slug, page, width) {
  if (slug === "bitfield") {
    const result = page.locator(".actions .result:visible");
    assert.match(await result.innerText(), /two copies of the same invoice/);
    assert.match(await result.innerText(), /original receipt ID/);
    assert.equal(await page.locator("details[open], #interrupt:visible").count(), 0);
    assert.equal(await page.locator("#explore").getAttribute("aria-expanded"), "false");
  }
  if (slug === "noctilume" && await page.locator(".standalone").count()) {
    const note = await page.locator(".description").boundingBox();
    const launch = await page.locator(".actions a").boundingBox();
    assert.ok(launch.y + launch.height < 844 && launch.height >= 44);
    if (width === 1440) {
      assert.ok(note.x > width / 5 && note.x + note.width <= launch.x);
      assert.ok(launch.x > width * .7);
    }
  }
}

export function registerCreativeOwners(build, visit) {
  test("Noctilume mounts a single local frame and keeps source and launch links after a missing file", async t => {
    const study = {
      title: "Ink intervals", year: "2026", medium: "Ink", brief: "Pen pressure",
      note: "A pen lifts at each turn.", instruction: "Draw slowly.", file: "",
      demo: "https://example.org/ink", source: "https://example.org/source",
    };
    const dist = await build(t, "noctilume", false, dir => {
      const studies = [
        { ...study, note: study.note.repeat(60) },
        { ...study, title: "Station", file: "station.html", demo: "" },
        { ...study, title: "Lost", file: "missing.html", still: { image: "lost.jpg", alt: "Ink on paper" } },
      ];
      writeFileSync(join(dir, "src/data/studies.ts"), "export const studies = " + JSON.stringify(studies));
    });
    const p = await visit(t, dist);
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.evaluate(() => document.fonts.ready);
    const selected = p.locator("article:visible");
    const controls = p.locator("nav button");
    assert.equal(await p.locator("iframe[src]").count(), 0);
    await controls.first().press("ArrowRight");
    assert.equal(await p.locator("iframe[src]").count(), 1);
    assert.match(await selected.locator("iframe").getAttribute("src"), /station\.html$/);
    await controls.nth(1).press("End");
    assert.equal(await p.locator("iframe[src], .still").count(), 0);
    assert.deepEqual(await selected.locator(".actions a").evaluateAll(as => as.map(a => a.href)),
      [study.demo, study.source]);
    await controls.last().press("Home");
    assert.ok(await controls.first().evaluate(el => document.activeElement === el));
    assert.ok(await controls.first().evaluate(el => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
      return el.matches(":focus-visible") && style.outlineStyle !== "none" &&
        parseFloat(style.outlineWidth) > 0 && style.outlineColor !== "rgba(0, 0, 0, 0)" &&
        rect.top >= ring && rect.bottom + ring <= innerHeight;
    }), "The focused study and its outline stay onscreen after a long note expands");
  });

  test("Witness Mark publishes a single observation and its limit without a fabricated comparison", async t => {
    const study = {
      slug: "label", title: "Label lift", part: "Paper seal", role: "Sample preparation",
      question: "Does the corner lift?", method: "Chill a sealed jar overnight.",
      runs: [{ slug: "dry", label: "Dry label", condition: "Cold glass", observation: "The paper curled at the seam." }],
      uncertainty: "Only one jar.",
    };
    const p = await visit(t, await build(t, "witness-mark", false, dir => {
      writeFileSync(join(dir, "src/data/trials.ts"), "export const trials = " + JSON.stringify([study]));
    }));
    for (const width of [320, 390, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      const copy = await p.locator("main").innerText();
      for (const fact of [study.question, study.runs[0].observation, study.uncertainty]) {
        assert.equal(copy.split(fact).length, 2);
      }
      assert.equal(await p.locator(".value, .scale, figure img").count(), 0);
      const limit = await p.locator(".field-note .limit").boundingBox();
      assert.ok(limit.y + limit.height < 844);
    }
  });

  const app = {
    id: "supply", name: "Supply check", platform: "Android", summary: "Count supplies offline.",
    scope: "I built the sync queue.", status: "confidential",
    features: [{ id: "stock", title: "Inventory", steps: [{
      id: "save", title: "Save a count", action: "Tap Save offline.",
      contribution: "I queued one update per shelf.", result: "Sync sends the final count.",
    }] }],
  };
  test("Screen Test identifies public text, withheld screens and responsibility at phone width", async t => {
    const dist = await build(t, "screen-test", false, dir => {
      writeFileSync(join(dir, "src/data/apps.ts"), "export const apps = " + JSON.stringify([app]));
    });
    const images = readdirSync(dist, { recursive: true }).filter(file => /\.(webp|png|jpe?g|avif)$/i.test(file));
    assert.deepEqual(images, [], "A text-only portfolio must omit sample screenshots and scenes");
    const p = await visit(t, dist);
    await p.setViewportSize({ width: 390, height: 844 });
    assert.equal(await p.locator("main img, #viewer, [data-zoom], .stage").count(), 0);
    assert.match(await p.locator(".intro").innerText(), /Public text\. Screenshots and artwork withheld/);
    assert.equal(await p.locator(".scope").innerText(), app.scope);
    const credit = p.locator("#supply-stock-save .credit");
    assert.match(await credit.innerText(), /one update per shelf/);
    const box = await credit.boundingBox();
    assert.ok(box.y + box.height < 844);
    assert.equal(await p.locator(".written .result").innerText(), app.features[0].steps[0].result);
  });

  test("Screen Test preserves public screenshots alongside a confidential project", async t => {
    const dist = await build(t, "screen-test", false, dir => {
      appendFileSync(join(dir, "src/data/apps.ts"), "\napps.push(" + JSON.stringify(app) + ");");
    });
    const p = await visit(t, dist);
    const image = p.locator("article:visible [data-zoom] img").first();
    await image.evaluate(img => img.decode());
    assert.ok(await image.isVisible());
    await p.goto(new URL("#supply-stock-save", p.url()).href);
    const text = p.locator("#supply-stock-save");
    await text.waitFor({ state: "visible" });
    assert.equal(await text.locator("img, [data-zoom], .stage").count(), 0);
    assert.equal(await text.locator(".result").innerText(), app.features[0].steps[0].result);
  });

  test("Screen Test rejects a supplied scene on a text-only confidential project", async t => {
    await assert.rejects(build(t, "screen-test", false, dir => {
      writeFileSync(join(dir, "src/data/apps.ts"),
        'import scene from "../screens/window-scene.webp";\nexport const apps = ' + JSON.stringify([app]) +
        ';\napps[0].features[0].steps[0].scene = scene;');
    }), /Confidential projects must be text only/);
  });

  test("Screen Test rejects a supplied screenshot on a text-only confidential project", async t => {
    await assert.rejects(build(t, "screen-test", false, dir => {
      writeFileSync(join(dir, "src/data/apps.ts"),
        'import screen from "../screens/window.webp";\nexport const apps = ' + JSON.stringify([app]) +
        ';\napps[0].features[0].steps[0].capture = { file: screen, alt: "A stock count" };');
    }), /Confidential projects must be text only/);
  });
}
