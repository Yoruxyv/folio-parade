import assert from "node:assert/strict";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

export function registerAccuracy(visit, checkPage) {
  test("Railcut counts retimings and ignores order without accepting duplicate routes", async t => {
    const page = await visit(t, "/demos/cold-open/work/railcut/", 320);
    await page.fill('[name="plan"]', "S1 07:20\nS3 08:15");
    for (const [revision, expected] of [
      ["S3 08:15\nS1 07:20", "2 planned · 0 changes"],
      ["S3 08:15\nS1 07:21", "2 planned · 1 change\nS1  07:20 → 07:21"],
      ["S3 08:18\nS1 07:21", "2 planned · 2 changes\nS1  07:20 → 07:21\nS3  08:15 → 08:18"],
      ["S3 08:15\nS3 07:21", "Duplicate route S3"],
    ]) {
      await page.fill('[name="update"]', revision);
      assert.equal(await page.locator("#demo output").textContent(), expected);
    }
  });

  test("Tidebook keeps the caution in readable text and returns focus from enlargement", async t => {
    const page = await visit(t, "/demos/last-train-home/projects/tidebook/", 320);
    const caption = page.locator("figcaption");
    const opener = page.locator("a.enlarge");
    assert.match(await caption.innerText(), /before 14:00.*illustrative.*Check local conditions before crossing/);
    assert.equal(await opener.getAttribute("href"), "/demos/last-train-home/projects/tidebook.svg");
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 568 });
      const style = await page.addStyleTag({ content: "figure img { display: none }" });
      assert.ok(await caption.isVisible());
      assert.ok(await caption.evaluate(el => parseFloat(getComputedStyle(el).fontSize) >= 16));
      await style.evaluate(el => el.remove());
      await opener.press("Enter");
      const large = page.locator("dialog[open] img");
      assert.ok((await large.boundingBox()).width > (await opener.boundingBox()).width);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("dialog[open]").count(), 0);
      assert.ok(await opener.evaluate(el => el === document.activeElement));
      await checkPage(page);
    }
  });

  test("community links tell the reader which topic, group or public list they open", async t => {
    for (const [slug, links] of [
      ["last-train-home", [
        ["https://github.com/topics/cartography", /cartography topic/i],
        ["https://www.flickr.com/groups/35mm/", /35mm group/i],
      ]],
      ["visiting-hours", [
        ["https://github.com/topics/gardening", /gardening topic/i],
        ["https://www.inaturalist.org/observations?place_id=any&taxon_id=47126", /public list/i],
      ]],
    ]) {
      const page = await visit(t, "/demos/" + slug + "/", 320);
      for (const [href, label] of links)
        assert.match(await page.locator(`a[href="${href}"]`).innerText(), label);
      await checkPage(page);
    }
  });

  test("Offcut’s downloaded A6 flyer identifies the third-party Canvas reference", async t => {
    const page = await visit(t, "/demos/copy-night/#offcut", 390);
    const href = "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API";
    const label = await page.locator(`#offcut .intro a[href="${href}"]`).innerText();
    assert.match(label, /third-party.*MDN Canvas API/i);
    await page.locator("#offcut .make").press("Enter");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator("#offcut .save").click(),
    ]);
    const png = readFileSync(await download.path());
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1240, 1748]);
    assert.ok(png.includes('"destination":"' + href + '"'));
    assert.ok(png.includes('"label":"' + label.trim() + '"', 0, "latin1"));
  });
}

export function registerAccuracyOwners(build, visit, layout) {
  test("Trestle flags a thumbnail reused as another finish’s full photo", async t => {
    const small = "field-160-oil-small.webp";
    const dist = await build(t, "trestle", false, dir => {
      const oil = { file: "field-160-oil.webp", small, alt: "Oiled walnut table", caption: "Studio sample" };
      const piece = {
        id: "field", title: "Field table", material: "Walnut", description: "A writing table.",
        variants: [{
          id: "160", title: "160 cm", unit: "cm", length: 160, depth: 88, height: 74,
          finishes: [
            { id: "oil", name: "Natural oil", image: oil },
            { id: "smoke", name: "Smoked", image: { ...oil, file: small, small: undefined } },
          ],
        }],
      };
      writeFileSync(join(dir, "src/data/pieces.ts"), "export const pieces = " + JSON.stringify([piece]));
    });
    const page = await visit(t, dist);
    await page.setViewportSize({ width: 390, height: 844 });
    for (const finish of ["Natural oil", "Smoked"]) {
      await page.getByRole("link", { name: finish, exact: true }).click();
      await layout(page);
      assert.ok(await page.locator("figure img").evaluate((el, file) => el.currentSrc.endsWith(file), small));
      assert.match(await page.locator("figcaption").innerText(), /Selected finish may differ/);
      assert.ok((await page.locator(".summary").innerText()).includes(finish));
    }
    await page.reload();
    assert.match(page.url(), /field\/160\/smoke\/$/);
    assert.match(await page.locator("figcaption").innerText(), /Selected finish may differ/);
  });

  test("Visiting Hours accepts a single destination without a default account or site badge", async t => {
    const href = "https://www.openstreetmap.org/";
    const dist = await build(t, "visiting-hours", false, dir => {
      const profile = { name: "Rio", introduction: "Peta jalan kaki.", language: "id", links: [{ label: "Peta", href }] };
      writeFileSync(join(dir, "src/profile.ts"), "export const profile = " + JSON.stringify(profile));
    });
    const page = await visit(t, dist);
    assert.deepEqual(await page.locator("a").evaluateAll(as => as.map(a => a.href)), [href]);
    assert.equal(await page.locator("details, link[rel=canonical]").count(), 0);
    assert.ok(!readdirSync(dist).includes("button.svg"));
    await layout(page);
  });

  test("Copy Night separates display, derivative and export permissions in the built starter", async t => {
    const dist = await build(t, "copy-night", false, dir => {
      const image = { file: "map.svg", display: true, derivative: true, alt: "Street map" };
      const flyer = { publish: true, destination: "https://developer.mozilla.org/", label: "MDN reference" };
      const piece = { name: "Walk", role: "Design", palette: "lagoon", summary: "One route.", note: "I drew a map." };
      const owner = {
        name: "Jo", shop: "Print Walk", occupation: "Designer", bio: "I draw routes.", sticker: "gear",
        projects: [
          { ...piece, id: "screen", image: { ...image, derivative: false }, flyer },
          { ...piece, id: "withheld", image: { ...image, file: "rain.svg", display: false }, flyer },
          { ...piece, id: "invalid", image, flyer: { ...flyer, destination: "https://example.org/" } },
          { ...piece, id: "disabled", image, flyer: { ...flyer, publish: false } },
          { ...piece, id: "approved", image, flyer },
        ],
      };
      writeFileSync(join(dir, "src/data/owner.ts"), "export const owner = " + JSON.stringify(owner));
    });
    assert.deepEqual(readdirSync(join(dist, "stock")), ["map.svg"]);
    const page = await visit(t, dist);
    const alt = id => page.locator("#" + id + " .page > img").getAttribute("alt");
    for (const id of ["invalid", "disabled"]) {
      await page.goto("http://localhost/#" + id);
      await page.locator("#" + id + " .make").press("Enter");
      assert.match(await alt(id), /Public preview. Export disabled/);
      assert.match(await page.locator('[role="status"]').innerText(), /Public preview. Export disabled/);
      assert.match(await page.locator("#" + id + " .outcome").innerText(), /Public preview · Export disabled/);
      assert.equal(await page.locator("#" + id + " :is(.save,.print)").count(), 0);
      assert.ok(readFileSync(join(dist, "flyers", id + ".png")).includes('"destination":null'));
    }
    assert.equal(await page.locator("#screen .save, #approved .save").count(), 2);
    // Identical titles and inks let us compare the centre of the actual generated
    // plates. Only the fully approved edition can contain the source illustration.
    const matches = await page.evaluate(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const ctx = canvas.getContext("2d");
      const editions = [];
      for (const img of document.querySelectorAll(".page > img")) {
        img.loading = "eager";
        await img.decode();
        ctx.drawImage(img, 46, 713, 1148, 584, 0, 0, 128, 128);
        editions.push(canvas.toDataURL());
      }
      return editions.map(data => data === editions[0]);
    });
    assert.deepEqual(matches, [true, true, true, true, false]);
    await layout(page);
  });
}
