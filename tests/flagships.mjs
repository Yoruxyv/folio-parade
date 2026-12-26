import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

export function registerFlagships(visit, checkPage, makePage) {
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
    assert.equal(await price(), "€3.50");
    await p.locator(".service a").last().press("Enter");
    assert.match(p.url(), /\/brera\/supper\/$/);
    assert.equal(await price(), "€14.00");
    await p.reload();
    assert.equal(await price(), "€14.00");
    await p.locator(".place summary").press("Enter");
    await p.locator(".options a").last().press("Enter");
    assert.match(p.url(), /\/isola\/morning\/$/);
    assert.equal(await price(), "€3.00");
    assert.match(await p.locator(".service").innerText(), /All day/i);
    assert.equal(
      await p.locator("time").getAttribute("datetime"),
      "2026-12-20",
    );
    await p.goBack();
    await p.locator('[data-scene="brera/supper"]').waitFor();
    assert.equal(await price(), "€14.00");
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
  test("Trestle keeps scale, stable centre, still image, finish and enquiry in sync", async (t) => {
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
}
