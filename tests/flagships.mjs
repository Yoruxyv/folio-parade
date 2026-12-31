import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

export function registerFlagships(visit, checkPage, makePage) {
  test("Daymark keeps both visible commands in each project's link names", async (t) => {
    const p = await visit(t, "/demos/daymark/", 390);
    const home = p.url();
    const stage = p.locator(".stage");
    for (const title of ["Meadow", "Local Line"]) {
      await p.locator(".work").getByRole("link", { name: title }).press("Enter");
      const quick = stage.getByRole("link", { name: "Quick view " + title, exact: true });
      const full = stage.getByRole("link", { name: "Read full case study for " + title, exact: true });
      assert.equal(await quick.count(), 1);
      assert.equal(await full.count(), 1);
      await full.press("Tab");
      assert.ok(await quick.evaluate((a) => a === document.activeElement));
      await p.keyboard.press("Enter");
      await p.getByRole("dialog", { name: title, exact: true }).waitFor();
      await p.keyboard.press("Escape");
      assert.ok(await quick.evaluate((a) => a === document.activeElement));
      await p.keyboard.press("Shift+Tab");
      assert.ok(await full.evaluate((a) => a === document.activeElement));

      // Chromium opens a blank tab for this modified click. Hold the fast local
      // navigation until Playwright attaches, then let the real request through.
      const destination = new URL(await full.getAttribute("href"), home).href;
      const gate = Promise.withResolvers();
      await p.context().route(destination, route => gate.promise.then(() => route.continue()));
      const [tab] = await Promise.all([
        p.context().waitForEvent("page"),
        quick.click({ modifiers: ["ControlOrMeta"] }),
      ]).finally(gate.resolve);
      await tab.waitForURL(destination);
      assert.equal(await tab.locator("h1").innerText(), title);
      await tab.close();
      await p.context().unroute(destination);
      assert.equal(p.url(), home);
      assert.equal(await p.locator("dialog[open]").count(), 0);
    }
  });
  test("Daymark returns to the selected project after reading its permanent page", async (t) => {
    const p = await visit(t, "/demos/daymark/", 390);
    const home = p.url();
    const entries = await p.evaluate(() => history.length);
    const local = p.locator(".work").getByRole("link", { name: "Local Line" });
    await local.press("Enter");
    assert.equal(await p.evaluate(() => history.length), entries);
    const full = p.locator(".direct:visible");
    const path = await local.getAttribute("href");
    await full.press("Enter");
    await p.waitForURL(new URL(path, home).href);
    await p.goBack();
    assert.equal(p.url(), home);
    assert.equal(await local.getAttribute("aria-current"), "true");
    assert.equal(await full.getAttribute("href"), path);
  });
  test("Daymark previews the decision and keeps its full note available on both screens", async (t) => {
    const page = await visit(t, "/demos/daymark/", 390);
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 850 });
      for (const project of await page.locator(".work a").all()) {
        await project.press("Enter");
        const active = page.locator(".stage article:visible");
        const preview = active.locator(".facts > span:last-child > span:last-child");
        assert.ok(await preview.isVisible());
        const excerpt = await preview.innerText();
        await active.locator(".sequence button").last().press("Enter");
        const note = await active.locator('.memo[aria-hidden="false"] p').innerText();
        assert.ok(excerpt && note.startsWith(excerpt) && note.length > excerpt.length);
        await active.locator(".sequence button").first().press("Enter");
      }
    }
  });
  test("Bitfield names the opening build and keeps a primary heading during inspection", async (t) => {
    const page = await visit(t, "/demos/bitfield/", 390);
    const entry = page.locator("#builds summary").first();
    const title = await entry.locator("h3").innerText();
    const summary = (await entry.locator("p").textContent()).trim();
    const inspect = page.getByRole("button", { name: title + " " + summary + " Inspect", exact: true });
    await inspect.press("Enter");
    assert.ok(await page.getByRole("heading", { name: title, level: 1 }).isVisible());
    await page.getByRole("button", { name: "Reassemble", exact: true }).press("Enter");
    assert.ok(await page.locator("h1").isVisible());
    assert.equal(await inspect.getAttribute("aria-expanded"), "false");
  });
  test("Second Edition identifies each archive link by printed volume and title", async (t) => {
    const p = await visit(t, "/demos/second-edition/", 390);
    const shelf = p.locator(".shelves");
    for (const book of await shelf.locator("a").all()) {
      const volume = await book.locator(".foil").innerText();
      const title = await book.locator(".book-title").innerText();
      const link = shelf.getByRole("link", { name: volume + " " + title });
      assert.equal(await link.count(), 1);
      assert.equal(await link.getAttribute("href"), await book.getAttribute("href"));
    }
  });
  test("Permanent numbers and the public guide list stay independent of catalogue position", async (t) => {
    const p = await visit(t, "/");
    const numbers = await p.locator(".entry small").allTextContents();
    for (const [slug, n] of [
      ["counterform", "11"],
      ["half-past", "17"],
      ["trestle", "19"],
    ]) {
      assert.equal(
        (
          await p.locator('[data-template="' + slug + '"] small').innerText()
        ).trim(),
        n,
      );
    }
    assert.equal(new Set(numbers).size, numbers.length);
    assert.match(
      await p.locator("h1").innerText(),
      new RegExp(String(numbers.length) + " free Astro"),
    );
  });
  test("Half Past keeps branch prices, dates, history and printed service together", async (t) => {
    const p = await visit(t, "/demos/half-past/", 390);
    const price = async () =>
      (await p.locator(".dish dd").first().innerText()).trim();
    const greeting = async () => (await p.locator('.seal [href="#lower-arc"]').textContent()).trim();
    assert.equal(await greeting(), "✦ GOOD MORNING ✦");
    assert.equal(await price(), "€3.50");
    await p.locator(".service a").last().press("Enter");
    assert.match(p.url(), /\/brera\/supper\/$/);
    assert.equal(await price(), "€14.00");
    assert.equal(await greeting(), "✦ GOOD EVENING ✦");
    await p.reload();
    assert.equal(await price(), "€14.00");
    await p.locator(".place summary").press("Enter");
    await p.locator(".options a").last().press("Enter");
    assert.match(p.url(), /\/isola\/morning\/$/);
    assert.equal(await price(), "€3.00");
    assert.equal(await greeting(), "✦ ✦ ✦");
    assert.match(await p.locator(".service").innerText(), /All day/i);
    assert.equal(
      await p.locator("time").getAttribute("datetime"),
      "2026-12-20",
    );
    await p.goBack();
    await p.locator('[data-scene="brera/supper"]').waitFor();
    assert.equal(await price(), "€14.00");
    assert.equal(await greeting(), "✦ GOOD EVENING ✦");
    await p.emulateMedia({ media: "print" });
    assert.equal(await p.locator(".pastry:visible").count(), 0);
    assert.equal(await p.locator(".dish:visible").count(), 6);
    assert.ok((await p.pdf({ format: "A4" })).length > 1000);
  });
  test("Half Past can reverse a transition before the first image has settled", async (t) => {
    const p = await visit(t, "/demos/half-past/", 1280, "no-preference");
    await p.evaluate(() => {
      for (let i = 0; i < 15; i++)
        document.querySelector(".service a:not([aria-current])").click();
    });
    await p.waitForFunction(() => !document.querySelector(".leaving"));
    assert.equal(
      await p.locator("main").getAttribute("data-scene"),
      "brera/supper",
    );
    assert.equal(await p.locator(".pastry img").count(), 1);
    await checkPage(p);
  });
  test("Counterform preserves input, selection and local privacy across all applications", async (t) => {
    const p = await visit(t, "/demos/counterform/", 390);
    await checkPage(p);
    const requests = [];
    p.on("request", (r) => requests.push(r.url()));
    const word = p.locator("#word");
    const original = p.url();
    await word.fill("Été 東京 العربية");
    await word.evaluate((el) => el.setSelectionRange(1, 3));
    for (const id of ["near", "fine", "far"]) {
      await p.locator("[data-choice=" + id + "]").click();
      assert.deepEqual(
        await word.evaluate((el) => [
          el === document.activeElement,
          el.selectionStart,
          el.selectionEnd,
        ]),
        [true, 1, 3],
      );
      assert.deepEqual(
        await p.locator("[data-proof]").allTextContents(),
        Array(3).fill("Été 東京 العربية"),
      );
    }
    await word.evaluate((el) => {
      el.dispatchEvent(new CompositionEvent("compositionstart"));
      el.value = "中";
      el.dispatchEvent(new InputEvent("input", { isComposing: true }));
    });
    assert.equal(
      await p.locator("[data-proof]").first().textContent(),
      "Été 東京 العربية",
    );
    await word.evaluate((el) => {
      el.value = "中文";
      el.dispatchEvent(new CompositionEvent("compositionend"));
    });
    assert.equal(await p.locator("[data-proof]").first().textContent(), "中文");
    await word.fill("W".repeat(120));
    await p.waitForSelector(".long");
    await checkPage(p);
    assert.deepEqual(
      await p.locator("[data-proof]").allTextContents(),
      Array(3).fill("W".repeat(120)),
    );
    assert.equal(p.url(), original);
    assert.deepEqual(
      await p.evaluate(() => [
        localStorage.length,
        sessionStorage.length,
        document.cookie,
      ]),
      [0, 0, ""],
    );
    assert.deepEqual(requests, []);
    await p.locator("#reset").press("Enter");
    assert.equal(await word.inputValue(), "Sotto");
  });
  test("Counterform exposes only supported weights and links the exact licence", async (t) => {
    const p = await visit(t, "/demos/counterform/");
    for (const [key, n] of [
      ["Home", "200"],
      ["End", "800"],
    ]) {
      await p.locator("#weight").press(key);
      assert.equal(await p.locator("output").innerText(), n);
    }
    await p.locator("summary").press("Enter");
    await p.locator(".picker a").last().press("Enter");
    await p.waitForURL("**/young-serif/");
    assert.equal(await p.locator("#weight").count(), 0);
    const href = await p.locator('a[href$=".txt"]').getAttribute("href");
    assert.match(href, /young-serif-OFL\.txt$/);
    assert.equal(
      await (await p.request.get(new URL(href, p.url()).href)).text(),
      readFileSync(
        "templates/counterform/public/assets/young-serif-OFL.txt",
        "utf8",
      ),
    );
  });
  test("Counterform names a failed font and keeps the visitor word editable", async (t) => {
    const p = await makePage();
    t.after(() => p.close());
    await p.route("**/bricolage.woff2", (r) => r.abort());
    await p.goto("/demos/counterform/");
    await p.locator("#fallback").waitFor({ timeout: 4000 });
    await p.locator("#word").fill("Lima");
    assert.deepEqual(await p.locator("[data-proof]").allTextContents(), [
      "Lima",
      "Lima",
      "Lima",
    ]);
  });
  test("Trestle keeps scale, stable centre, stable photo frame, finish and enquiry in sync", async (t) => {
    const p = await visit(t, "/demos/trestle/");
    for (const [length, extended, depth] of [
      [160, 220, 88],
      [190, 270, 95],
    ]) {
      if (length === 190) {
        await p.locator(".sizes a").last().click();
        await p.locator(".finish").last().click();
        await p.reload();
        assert.match(p.url(), /field\/190\/smoke\/$/);
        assert.match(await p.locator(".summary").innerText(), /Smoked/);
      }
      const plan = p.locator("#footprint");
      // Measure the footprint edge itself. Playwright's outer box includes the pen stroke.
      const measure = () =>
        plan.evaluate((el) => {
          const { x, width, height } = el.getBoundingClientRect();
          return { x, width, height };
        });
      const a = await measure(),
        image = await p.locator("figure img").boundingBox();
      await p.locator("[data-view=extended]").press("Enter");
      const b = await measure();
      assert.ok(Math.abs(b.width / a.width - extended / length) < 0.001);
      assert.ok(Math.abs(a.width / a.height - length / depth) < 0.001);
      assert.ok(Math.abs(a.x + a.width / 2 - b.x - b.width / 2) < 0.1);
      assert.deepEqual(await p.locator("figure img").boundingBox(), image);
      assert.match(
        await p.locator(".readout strong").innerText(),
        new RegExp(String(extended - length)),
      );
      const draft = new URL(
        await p.locator("a.cta").getAttribute("href"),
      ).searchParams.get("body");
      assert.ok(
        draft.includes((await p.locator(".summary").innerText()).trim()),
      );
      assert.ok(
        draft.includes(
          "Closed " + length + " cm, extended " + extended + " cm",
        ),
      );
      await p.locator("[data-view=closed]").press("Enter");
    }
    await p.emulateMedia({ media: "print" });
    assert.equal(await p.locator("a.finish:visible").count(), 1);
    assert.ok((await p.pdf({ format: "A4" })).length > 1000);
    await p.emulateMedia({ media: "screen" });
    await p.goBack();
    await p.waitForURL("**/190/oil/");
    assert.match(await p.locator(".summary").innerText(), /Natural oil/);
  });
  test("Trestle shows a fixed piece without unused controls", async (t) => {
    const p = await visit(t, "/demos/trestle/pieces/beam/126/oil/", 320);
    assert.equal(await p.locator("a.finish, .states, .sizes").count(), 0);
    assert.match(
      await p.locator(".summary").innerText(),
      /Length 126 cm, depth 39 cm, height 45 cm/,
    );
    await checkPage(p);
  });
  test("Half Past delivers new details before a slow supper photo and survives a reversal", async (t) => {
    const p = await makePage();
    t.after(() => p.close());
    let release;
    const wait = new Promise((r) => {
      release = r;
    });
    let requested = 0;
    await p.route("**/evening*.webp", async (route) => {
      requested++;
      await wait;
      await route.continue();
    });
    await p.goto("/demos/half-past/");
    const service = p.locator(".service a");
    try {
      assert.equal(requested, 0);
      const intent = p.waitForRequest("**/evening*.webp");
      await service.last().focus();
      await intent;
      await service.last().press("Enter");
      assert.equal(await p.locator(".dish dd").first().innerText(), "€14.00");
      assert.match(await p.locator(".hours").innerText(), /6 pm/);
      await service.first().press("Enter");
    } finally {
      release();
    }
    await p.waitForFunction(() => !document.querySelector(".leaving"));
    assert.equal(await p.locator(".dish dd").first().innerText(), "€3.50");
    assert.equal(await p.locator("figcaption").isVisible(), true);
    await p.locator("summary").click();
    await p.locator(".options a").last().press("Enter");
    assert.ok(
      await p
        .locator("summary")
        .evaluate((el) => el === document.activeElement),
    );
    assert.equal(await p.locator(".dish dd").first().innerText(), "€3.00");
    assert.equal(
      await p.locator(".brand").evaluate((el) => el.getAnimations().length),
      0,
    );
    await checkPage(p);
  });
  test("Half Past reduced motion changes service and focus without a departing layer", async (t) => {
    const p = await visit(t, "/demos/half-past/", 320);
    await p.locator(".service a").last().press("Enter");
    assert.equal(await p.locator(".leaving").count(), 0);
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    assert.equal(
      await p
        .locator(".service [aria-current]")
        .evaluate((el) => el === document.activeElement),
      true,
    );
    await checkPage(p);
  });
  test("Trestle shows the correct photograph, full image and caption across all eight states", async (t) => {
    const p = await visit(t, "/demos/trestle/", 390);
    const files = new Set();
    for (const size of [160, 190])
      for (const finish of ["oil", "smoke"]) {
        await p.goto(
          new URL(
            "/demos/trestle/pieces/field/" + size + "/" + finish + "/",
            p.url(),
          ).href,
        );
        for (const open of [false, true]) {
          const length = open ? (size === 160 ? 220 : 270) : size;
          const stem = "field-" + size + "-" + finish + (open ? "-open" : "");
          await p
            .locator("[data-view=" + (open ? "extended" : "closed") + "]")
            .click();
          const hero = p.locator("figure img");
          await p.waitForFunction(
            (stem) =>
              document
                .querySelector("figure img")
                .currentSrc.endsWith(stem + "-small.webp"),
            stem,
          );
          assert.ok((await hero.getAttribute("src")).endsWith(stem + ".webp"));
          const caption = await p.locator("figcaption span").innerText();
          assert.match(
            caption,
            new RegExp(length + " cm " + (open ? "extended" : "closed")),
          );
          assert.ok(
            caption.includes(finish === "oil" ? "Natural oil" : "Smoked"),
          );
          assert.equal(
            new URL(p.url()).searchParams.get("view"),
            open ? "extended" : null,
          );
          assert.equal(
            await hero.evaluate((el) => el.getAnimations().length),
            0,
          );
          await p.locator(".inspect").press("Enter");
          const full = p.locator("dialog[open] img");
          await full.evaluate((el) => el.decode());
          const source = await full.getAttribute("src");
          assert.ok(source.endsWith(stem + ".webp"));
          files.add(source);
          await p.locator(".zoom").click();
          assert.equal(
            await p.locator(".zoom").getAttribute("aria-pressed"),
            "true",
          );
          await p.keyboard.press("Escape");
          assert.equal(await p.locator("dialog[open]").count(), 0);
          assert.ok(
            await p
              .locator(".inspect")
              .evaluate((el) => el === document.activeElement),
          );
          await checkPage(p);
        }
      }
    assert.equal(files.size, 8);
  });
  test("Trestle carries an open table through finish, size, refresh and Back", async (t) => {
    const p = await visit(t, "/demos/trestle/?view=extended");
    await p.locator(".finish").last().click();
    await p.locator(".sizes a").last().click();
    await p.reload();
    assert.match(p.url(), /190\/smoke\/\?view=extended$/);
    assert.equal(
      await p.locator(".drawing").getAttribute("data-state"),
      "extended",
    );
    await p.locator('figure img[src$="190-smoke-open.webp"]').waitFor();
    await p.goBack();
    await p.locator('figure img[src$="160-smoke-open.webp"]').waitFor();
    await p.locator("[data-view=closed]").click();
    await p.locator('figure img[src$="160-smoke.webp"]').waitFor();
    await checkPage(p);
  });
  test("Trestle ignores an extended image that arrives after the user closes the plan", async (t) => {
    const p = await makePage();
    t.after(() => p.close());
    let release;
    const wait = new Promise((r) => (release = r));
    await p.route("**/*-open.webp", async (route) => {
      await wait;
      await route.continue();
    });
    await p.goto("/demos/trestle/");
    const arrives = p.waitForResponse("**/*-open.webp");
    await p.click("[data-view=extended]");
    await p.click("[data-view=closed]");
    release();
    await (await arrives).finished();
    await p.evaluate(async () => {
      await document.images[0].decode();
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
    });
    assert.match(
      await p.locator("figcaption span").innerText(),
      /160 cm closed/,
    );
    assert.match(
      await p.locator("figure img").getAttribute("src"),
      /160-oil.webp$/,
    );
  });
}
