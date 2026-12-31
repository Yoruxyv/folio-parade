import assert from "node:assert/strict";
import { test } from "node:test";

// Transparent controls in these examples show the page background.
async function checkContrast(surfaceElement, control = surfaceElement, property = "color") {
  const surface = await surfaceElement.evaluate(el => {
    const background = getComputedStyle(el).backgroundColor;
    return background === "rgba(0, 0, 0, 0)" ? getComputedStyle(document.body).backgroundColor : background;
  });
  const foreground = await control.evaluate((el, key) => getComputedStyle(el)[key], property);
  function luminance(rgb) {
    // CSS color-mix() serializes sRGB channels as fractions.
    const channels = rgb.startsWith("color(srgb ")
      ? rgb.slice("color(srgb ".length, -1).split(" ").map(Number)
      : rgb.match(/\d+/g).map(channel => Number(channel) / 255);
    const [r, g, b] = channels.map(x => {
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const [low, high] = [luminance(surface), luminance(foreground)].sort((a, b) => a - b);
  const minimum = property === "outlineColor" ? 3 : 4.5;
  assert.ok((high + 0.05) / (low + 0.05) >= minimum, foreground + " on " + surface);
}

export function registerPickerTests(visit, checkPage) {
  for (const slug of ["dailies", "footfall", "gutter"]) {
    test(slug + " keeps the keyboard skip link readable under the pointer", async t => {
      const p = await visit(t, "/demos/" + slug + "/");
      await p.keyboard.press("Tab");
      const skip = p.getByRole("link", { name: "Skip to content" });
      await skip.hover();
      assert.ok(await skip.evaluate(el => el.matches(":focus-visible:hover")));
      await checkContrast(skip);
    });
  }

  for (const [slug, surface, target] of [
    ["callout", "footer", "footer a[href='#top']"],
    // The darker squares in the check pattern show the body color.
    ["jam-parade", "body", ".tiles article:first-child button"],
  ]) {
    test(slug + " keeps the focus ring distinct from the surrounding surface", async t => {
      const p = await visit(t, "/demos/" + slug + "/");
      const control = p.locator(target);
      await control.focus();
      assert.ok(await control.evaluate(el => el.matches(":focus-visible") &&
        getComputedStyle(el).outlineStyle !== "none" && parseFloat(getComputedStyle(el).outlineWidth) > 0));
      await checkContrast(p.locator(surface), control, "outlineColor");
    });
  }

  test("Bitfield's invitation remains readable on hover, focus and return from Inspect", async t => {
    const p = await visit(t, "/demos/bitfield/");
    const card = p.locator("#explore");
    const cue = card.locator(".inspect-cue");
    const surface = el => getComputedStyle(el).backgroundColor;
    const dark = await card.evaluate(surface);
    const idle = await cue.evaluate(surface);
    async function checkInvitation() {
      assert.equal(await card.evaluate(surface), dark);
      assert.notEqual(await cue.evaluate(surface), idle);
      await checkContrast(card, card.locator(".invitation"));
      await checkContrast(card, card.locator("strong"));
      await checkContrast(cue);
    }
    await card.hover();
    await checkInvitation();
    await p.mouse.move(0, 0);
    await card.focus();
    assert.ok(await card.evaluate(el => el.matches(":focus-visible")));
    await checkInvitation();
    await card.press("Enter");
    await card.hover();
    await checkContrast(card, card.locator(".return"));
    await card.click();
    await checkInvitation();
    const change = p.locator(".tilt button").first();
    await change.hover();
    await checkContrast(change);
  });

  test("the picker shows the last choice, cancels with Escape and opens only on commit", async t => {
    const p = await visit(t, "/templates/looseleaf/?width=390", 1440);
    const picker = p.locator("#picker");
    const active = p.locator("[data-active]");
    await picker.press("End");
    const last = p.getByRole("option").last();
    assert.equal(await picker.getAttribute("aria-activedescendant"), await last.getAttribute("id"));
    assert.equal(await active.getAttribute("formaction"), await last.getAttribute("formaction"));
    const item = await last.boundingBox();
    assert.ok(item.y >= 0 && item.y + item.height <= p.viewportSize().height);
    await checkContrast(p.locator("#previews"), last);
    await p.keyboard.press("Home");
    await checkContrast(active);
    await p.keyboard.press("Escape");
    assert.equal(await picker.innerText(), "Looseleaf");
    assert.equal(await picker.getAttribute("aria-activedescendant"), null);
    assert.ok(await picker.evaluate(el => el === document.activeElement));
    await picker.press("Space");
    await p.keyboard.press("ArrowDown");
    assert.equal(await active.getAttribute("formaction"), "/templates/daymark/");
    assert.equal(await p.locator(".download").getAttribute("href"), "/downloads/looseleaf.zip");
    await picker.press("Tab");
    assert.ok(await p.locator('[data-width="0"]').evaluate(el => el === document.activeElement));
    await p.keyboard.press("Shift+Tab");
    assert.ok(await picker.evaluate(el => el === document.activeElement));
    await p.keyboard.type("bit");
    assert.equal(await active.getAttribute("formaction"), "/templates/bitfield/");
    await p.keyboard.press("Enter");
    await p.waitForURL(url => url.pathname === "/templates/bitfield/");
    assert.equal(await p.locator(".download").getAttribute("href"), "/downloads/bitfield.zip");
    assert.ok(await picker.evaluate(el => el.matches(":focus")));
  });

  test("hover, dismissal and reselecting the current preview never reload the document", async t => {
    const p = await visit(t, "/templates/counterform/", 1024);
    const picker = p.locator("#picker");
    const start = p.url();
    const documentHandle = await p.locator("html").elementHandle();
    await picker.click();
    await p.getByRole("option", { name: "Bitfield" }).hover();
    assert.equal(await picker.innerText(), "Counterform");
    await p.locator("#appearance").click();
    assert.equal(await picker.getAttribute("aria-expanded"), "false");
    await picker.press("Enter");
    await p.getByRole("option", { selected: true }).click();
    assert.equal(p.url(), start);
    assert.ok(await documentHandle.evaluate(el => el === document.documentElement));
    assert.equal(await picker.getAttribute("aria-expanded"), "false");
    assert.ok(await picker.evaluate(el => el === document.activeElement));
  });

  test("the preview theme toggle stays reachable on a narrow phone without recoloring the demo", async t => {
    const p = await visit(t, "/templates/bitfield/", 320);
    await p.emulateMedia({ colorScheme: "light" });
    const appearance = p.getByRole("button", { name: "Switch to dark mode" });
    const target = await appearance.boundingBox();
    assert.ok(target.x >= 0 && target.x + target.width <= 320 && target.width >= 44 && target.height >= 44);
    await appearance.press("Enter");
    assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await p.frameLocator("iframe").locator("html").evaluate(() =>
      matchMedia("(prefers-color-scheme: dark)").matches), false);
    await p.addStyleTag({ content: ":root { font-size: 200% }" });
    await checkPage(p);
  });
}
