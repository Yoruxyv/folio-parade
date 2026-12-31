import assert from "node:assert/strict";
import { test } from "node:test";

export function registerEditorial(visit, checkPage) {
  test("Narrow specimens and date choices leave usable travel and readable labels", async t => {
    const p = await visit(t, "/demos/counterform/", 320);
    const weight = p.locator("#weight");
    assert.ok((await weight.boundingBox()).width >= 160);
    await weight.press("Home");
    assert.equal(await p.locator('output[for="weight"]').innerText(), await weight.inputValue());
    await weight.press("End");
    assert.equal(await weight.inputValue(), await weight.getAttribute("max"));
    await p.goto(new URL("/demos/fold-distance/", p.url()).href);
    const first = p.locator("#first");
    await first.selectOption({ index: 2 });
    assert.ok((await first.boundingBox()).width > 220);
    assert.ok((await p.locator("#last").boundingBox()).y > (await first.boundingBox()).y);
    assert.match(await p.locator("#selection").textContent(), /Weather Desk.*Cloud Line/);
    await checkPage(p);
  });

  test("Fold Distance keeps the two date menus ordered, cancellable and separate from the ridge", async t => {
    const p = await visit(t, "/demos/fold-distance/", 1280);
    const first = p.getByRole("combobox", { name: "From" });
    const last = p.getByRole("combobox", { name: "To" });
    await first.evaluate(el => el.scrollIntoView({ block: "center" }));
    const before = await p.evaluate(() => scrollY);
    assert.equal(await first.inputValue(), "0");
    assert.equal(await last.inputValue(), "5");
    assert.ok(await first.locator("option").last().evaluate(el => el.matches(":disabled")));
    assert.ok(await last.locator("option").first().evaluate(el => el.matches(":disabled")));
    if (await p.evaluate(() => CSS.supports("appearance: base-select") && CSS.supports("selector(select::picker(select))"))) {
      for (const [control, key] of [[first, "ArrowDown"], [last, "ArrowUp"]]) {
        assert.equal(await control.evaluate(el => getComputedStyle(el, "::picker(select)").appearance), "base-select");
        const original = await control.inputValue();
        await control.press("Space");
        await p.keyboard.press(key);
        assert.ok(await control.evaluate(el => el.matches(":open") && !!el.querySelector("option:focus:not(:checked)")));
        const row = await control.locator("option:focus").boundingBox();
        assert.ok(row.y >= 0 && row.y + row.height <= p.viewportSize().height);
        await p.keyboard.press("Escape");
        assert.equal(await control.inputValue(), original);
        assert.equal(await p.locator("#fold").getAttribute("aria-expanded"), "false");
      }
      assert.equal(await p.evaluate(() => scrollY), before);
    }
    if (await first.evaluate(el => getComputedStyle(el).appearance === "base-select")) {
      const size = p.viewportSize();
      await p.setViewportSize({ width: 844, height: 390 });
      const large = await p.addStyleTag({ content: "html { font-size: 200% }" });
      await first.evaluate(el => el.scrollIntoView({ block: "center" }));
      await first.press("Space");
      await p.keyboard.press("End");
      const row = await first.locator("option:focus").boundingBox();
      assert.ok(row.y >= 0 && row.y + row.height <= 390);
      await p.keyboard.press("Escape");
      await large.evaluate(el => el.remove());
      await p.setViewportSize(size);
    }
    await first.selectOption("2");
    assert.equal(await last.locator("option:disabled").count(), 3);
    await last.selectOption("4");
    assert.equal(await first.locator("option:disabled").count(), 2);
    await p.locator("#fold").press("Enter");
    assert.match(await p.locator("#pair").innerText(), /Weather Desk[\s\S]*Ledge/i);
    await last.selectOption("3");
    assert.ok(await p.locator("#compare").isHidden());
    assert.match(await p.locator("#selection").textContent(), /Weather Desk.*Beacon Kit/);
    await checkPage(p);
  });

  async function changeFamily(page, slug) {
    await page.locator("summary").press("Enter");
    await page.locator('.picker a[href*="/family/' + slug + '/"]').press("Enter");
    await page.waitForURL("**/family/" + slug + "/");
    await page.locator("#word").waitFor();
  }
  async function expectTrial(page, trial) {
    assert.equal(await page.locator("#word").inputValue(), trial);
    assert.deepEqual(await page.locator("[data-proof]").allTextContents(), Array(3).fill(trial));
    const url = new URL(page.url());
    assert.equal(url.search + url.hash, "");
    await checkPage(page);
  }

  test("a typed specimen follows a family link once and Reset uses the new face's own word", async t => {
    const p = await visit(t, "/demos/counterform/", 390);
    await p.locator("#word").fill("Été Pagi");
    await changeFamily(p, "young-serif");
    await expectTrial(p, "Été Pagi");
    assert.deepEqual(await p.evaluate(() => [sessionStorage.length, localStorage.length, document.cookie]), [0, 0, ""]);
    await p.locator("#reset").press("Enter");
    await expectTrial(p, "Orto");
    await changeFamily(p, "bricolage");
    await expectTrial(p, "Sotto");
    await p.locator("#word").fill("インク Café");
    await changeFamily(p, "young-serif");
    await expectTrial(p, "インク Café");
    await p.reload();
    await expectTrial(p, "Orto");
  });

  test("a storage restriction leaves both family links and the new specimen editor usable", async t => {
    const p = await visit(t, "/demos/counterform/", 320, "reduce", () => {
      Object.defineProperty(window, "sessionStorage", { get() { throw new DOMException("Blocked", "SecurityError"); } });
    });
    await p.locator("#word").fill("Été Pagi");
    await changeFamily(p, "young-serif");
    await expectTrial(p, "Orto");
    await p.locator("#word").fill("Été");
    await expectTrial(p, "Été");
  });

  test("Double Bill names the alternative destination before the swap and after Back", async t => {
    const p = await visit(t, "/demos/double-bill/", 320);
    const turn = title => p.getByRole("link", { name: "Reverse pair · Try " + title, exact: true });
    const reason = p.locator(".reason:visible");
    const initial = await reason.innerText();
    await p.locator(".spoiler summary").press("Enter");
    await turn("Kite Days").press("Enter");
    await turn("Sky Whale").waitFor();
    assert.match(await p.locator(".synopsis summary:visible").innerText(), /Kite Days/);
    assert.notEqual(await reason.innerText(), initial);
    assert.equal(await p.locator(".spoiler[open]").count(), 0);
    assert.match(await p.locator("#permalink").inputValue(), /\/pairs\/let-go\/reverse\/$/);
    await checkPage(p);
    await p.goBack();
    await turn("Kite Days").waitFor();
    assert.equal(await reason.innerText(), initial);
    assert.match(await p.locator(".synopsis summary:visible").innerText(), /Sky Whale/);
  });

  test("Low Water names the retired work before motion and links to its successor without scripts", async t => {
    const p = await visit(t, "/demos/low-water/", 390);
    await p.getByRole("link", { name: "Projects & archive" }).waitFor();
    const reveal = p.getByRole("button", { name: "How Gull replaced Jetty" });
    assert.equal(await reveal.getAttribute("aria-expanded"), "false");
    await reveal.press("Enter");
    await p.getByRole("button", { name: "Back to Gull" }).press("Enter");
    assert.equal(await reveal.getAttribute("aria-expanded"), "false");
    const plain = await p.context().browser().newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 850 } });
    t.after(() => plain.close());
    await plain.goto(p.url());
    await plain.getByRole("link", { name: "How Gull replaced Jetty" }).press("Enter");
    await plain.waitForURL("**/work/jetty/");
    await plain.locator('main a[href$="/work/gull/"]').first().press("Enter");
    await plain.waitForURL("**/work/gull/");
    await checkPage(plain);
  });
}
