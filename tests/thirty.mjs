import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";

export function registerThirty(visit, checkPage) {
  test("Upstream links the review to the original dated source and back", async (t) => {
    const p = await visit(t, "/demos/upstream/#archive", 390);
    await p.locator("#archive summary").press("Enter");
    await p.locator('#archive a[href="#source-archive-verb"]').press("Enter");
    const source = p.locator("#source-archive-verb:target");
    assert.equal(await source.locator("strong").textContent(), "Mara Bell");
    assert.equal(await source.locator("time").getAttribute("datetime"), "2026-06-10");
    await source.locator("a").press("Enter");
    await p.locator("#archive:target details[open]").waitFor();
    await checkPage(p);
  });

  test("Right Build withdraws an incompatible download until the package changes", async (t) => {
    const p = await visit(t, "/demos/right-build/", 390);
    const download = p.locator("#result a[download]");
    await p.locator('input[value="portable"]').press("Space");
    assert.match(await p.locator("#result .file").innerText(), /Text only/);
    assert.match(await download.getAttribute("download"), /win-x64\.zip\.txt$/);
    await p.locator('input[value="arm64"]').press("Space");
    assert.equal(await download.count(), 0);
    assert.match(await p.locator("#result .alert").innerText(), /Choose Installer/);
    await p.locator('input[value="installer"]').press("Space");
    assert.match(await download.getAttribute("download"), /win-arm64\.msi\.txt$/);
    await p.reload();
    assert.match(decodeURIComponent(await download.getAttribute("href")), /Windows · ARM64 · Installer/);
  });

  test("Callout keeps both words on the sign when the display font fails", async (t) => {
    const p = await visit(t, "/demos/callout/", 320);
    await p.route("**/*.woff2", route => route.abort("aborted"));
    await p.reload();
    await p.evaluate(() => document.fonts.ready);
    assert.ok(await p.evaluate(() => [...document.fonts].some(f => f.family === "Sign" && f.status === "error")));
    const words = p.locator(".mark span");
    assert.deepEqual(await words.allTextContents(), ["Quick", "Spoke"]);
    for (const width of [320, 360, 390, 768]) {
      await p.setViewportSize({ width, height: 844 });
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      assert.ok(await words.evaluateAll(nodes => nodes.every(node => {
        const rect = node.getBoundingClientRect();
        return rect.left >= 0 && rect.right <= innerWidth && rect.height > 0;
      })), `Sign fits at ${width}px`);
    }
  });

  test("Callout keeps the enquiry specific to the job and district", async (t) => {
    const p = await visit(t, "/demos/callout/#visit-wheel.quay", 390);
    assert.equal(await p.locator("#decision").textContent(), "Ask first");
    await p.locator("#service").selectOption("puncture");
    assert.equal(await p.locator("#decision").textContent(), "Covered");
    await p.locator("#district").selectOption("point");
    assert.equal(await p.locator("#decision").textContent(), "Unlisted");
    await p.locator("#request summary").press("Enter");
    assert.match(await p.locator("#draft").inputValue(), /Puncture repair in North Quay Point/);
    await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await p.locator("#draft").fill("Please check my wheel.");
    await p.locator("#copy").press("Enter");
    await p.getByText("Copied. Paste into your own message.").waitFor();
    await p.locator("#draft").fill("   ");
    await p.locator("#copy").press("Enter");
    assert.equal(await p.locator("#feedback").textContent(), "Enter an enquiry before copying.");
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()), "Please check my wheel.");
    await p.goBack();
    await p.locator('#result[data-status="covered"]').waitFor();
    assert.equal(await p.locator("#district").inputValue(), "quay");
  });

  test("Callout waits for a district, including after restoring a service link", async (t) => {
    const p = await visit(t, "/demos/callout/", 320);
    const pending = async () => {
      await p.locator('#result[data-status="pending"]').waitFor();
      assert.equal(await p.locator("#district").inputValue(), "");
      assert.equal(await p.locator("#request").isVisible(), false);
      assert.equal(await p.locator("#draft").inputValue(), "");
    };
    await pending();
    await p.locator("#service").selectOption("wheel");
    await p.reload();
    await pending();
    assert.equal(await p.locator("#service").inputValue(), "wheel");
    await p.locator("#district").selectOption("point");
    assert.equal(await p.locator("#route").textContent(), "North Quay Point · Wheel rebuild");
    assert.equal(await p.locator("#decision").textContent(), "Covered");
    assert.ok(await p.locator("#request").isVisible());
    await p.goBack();
    await pending();
    await p.goForward();
    await p.locator('#result[data-status="covered"]').waitFor();
    assert.equal(await p.locator("#district").inputValue(), "point");
    await checkPage(p);
  });

  test("First Run restores the opening example and keeps Setup reachable with enlarged text", async t => {
    const p = await visit(t, "/demos/first-run/", 320);
    await p.setViewportSize({ width: 320, height: 700 });
    await p.addStyleTag({ content: ":root { font-size: 200% }" });
    await p.evaluate(() => document.fonts.ready);
    const setup = p.locator("[data-jump=setup]");
    const box = await setup.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= 320);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
    await p.locator("#v2-duplicate").waitFor();
    await p.locator("[data-choice=valid]:visible").press("Enter");
    await p.locator("#v2-valid").waitFor();
    await p.goBack();
    await p.locator("#v2-duplicate").waitFor();
    assert.equal(await p.locator(".sample:visible").getAttribute("data-download"), "duplicate");
  });

  test("First Run pairs the selected recording with the correct script and CSV", async (t) => {
    execFileSync(process.execPath, ["src/verify-demo.mjs"], { cwd: "templates/first-run" });
    const p = await visit(t, "/demos/first-run/#v2-duplicate", 390);
    for (const version of [2, 1]) {
      await p.locator('[data-version="v' + version + '"]').press("Enter");
      const recording = p.locator("article:visible");
      const title = "Duplicate header · v" + (version === 2 ? "2.1.0" : "1.4.0");
      assert.equal(await recording.getByRole("heading", { level: 2, name: title }).count(), 1);
      for (const name of [/sales.csv/, /Command/, /Output/, /Check version/]) {
        const block = p.getByRole("group", { name });
        assert.equal(await block.count(), 1);
        assert.equal(await block.getAttribute("tabindex"), "0");
      }
      const script = "rowmark-" + version + ".mjs";
      const link = p.locator('a[download$=".mjs"]:visible');
      assert.equal(await link.getAttribute("download"), script);
      const source = readFileSync("templates/first-run/public/assets/" + script, "base64");
      assert.equal(await link.getAttribute("href"), "data:application/octet-stream;base64," + source);
      assert.match(await p.locator("article:visible strong").textContent(), /Exit 2/);
      assert.match(decodeURIComponent(await p.locator(".sample:visible").getAttribute("href")), /item,net,net/);
    }
    await p.locator(".proceed:visible").press("Enter");
    assert.equal(await p.locator("article:visible strong").textContent(), "Pass · Exit 0");
    assert.match(decodeURIComponent(await p.locator(".sample:visible").getAttribute("href")), /item,net,tax/);
    assert.equal(await p.locator(".edit:visible").textContent(), "Changed net to tax");
    assert.equal(await p.locator(".phase-0 code:visible").textContent(), "item,net,tax\nDesk,80,16\nLamp,30,6");
  });

  test("Sidecar preserves correction links and includes every note in the RSS feed", async (t) => {
    const p = await visit(t, "/demos/sidecar/#note-stop-button", 390);
    await p.locator("#note-stop-button .notice a").press("Enter");
    await p.locator("#note-last-block:target .notice a").press("Enter");
    await p.locator("#at-stop-button:target").waitFor();
    const feed = "/demos/sidecar/rss.xml";
    assert.equal(await p.locator('link[type="application/rss+xml"]').getAttribute("href"), feed);
    assert.equal(await p.locator("a[download]").getAttribute("href"), feed);
    const items = await p.evaluate(async (path) => {
      const xml = new DOMParser().parseFromString(await (await fetch(path)).text(), "application/xml");
      return [...xml.querySelectorAll("channel > item")].map(item =>
        ["title", "link", "guid"].map(field => item.querySelector(field).textContent));
    }, feed);
    const site = process.env.SITE_URL
      ? new URL("/demos/sidecar/", process.env.SITE_URL).href : "https://overtone.example/";
    const notes = await p.locator("article").evaluateAll((nodes, site) => nodes.map(note => {
      const url = site + "#" + note.id;
      return [note.querySelector("h2").textContent, url, url];
    }), site);
    assert.equal(await p.locator("article button[data-url]").first().getAttribute("data-url"), notes[0][1]);
    assert.equal(notes.length, 7);
    assert.deepEqual(items, notes);
  });

  test("In Scope keeps requests out of the base offer and prints only the chosen brief", async (t) => {
    const p = await visit(t, "/demos/in-scope/", 390);
    const included = p.locator("article:visible .includes");
    const initial = await included.innerText();
    await p.locator("#one-page-blog").press("Space");
    assert.equal(await included.innerText(), initial);
    assert.equal(await p.locator("#count").innerText(), "1 optional request");
    await p.locator("#count a").press("Enter");
    await p.locator('#discuss-one-page:target [data-option="blog"]').waitFor();
    await p.locator('input[value="shop"]').press("Space");
    assert.equal(await p.locator("#count").innerText(), "0 optional requests");
    await p.emulateMedia({ media: "print" });
    assert.equal(await p.locator("article:visible h2").textContent(), "Shop setup");
    assert.equal(await p.locator("[data-option]:visible").count(), 0);
  });

  test("In Scope copies only open questions, selected extras and the current notes", async (t) => {
    const p = await visit(t, "/demos/in-scope/", 1280);
    await p.evaluate(() => { Object.defineProperty(navigator, "clipboard", { value: undefined }); });
    await p.locator("#one-page-blog").press("Space");
    await p.locator(".copy").press("Enter");
    const input = p.locator("#text");
    await input.waitFor();
    assert.match(await input.inputValue(), /To discuss\nWhen does the site need to go live\?\nOptional requests\nRequests here stay outside the offer\. None are approved or priced\.\nA blog\n/);
    assert.doesNotMatch(await input.inputValue(), /New photography|None selected/);
    await p.locator('input[value="review"]').press("Space");
    const discussion = p.locator("#discuss-review");
    assert.equal(await discussion.isVisible(), false);
    await p.locator("#note-review").fill("Please start with the booking form.");
    assert.ok(await discussion.isVisible());
    await p.locator(".copy").press("Enter");
    await input.waitFor();
    const copied = await input.inputValue();
    assert.match(copied, /Client notes for review\nPlease start with the booking form\./);
    assert.doesNotMatch(copied, /A blog|Optional requests/);
    await p.emulateMedia({ media: "print" });
    const printed = await p.locator("article:visible [data-line]:visible")
      .evaluateAll(lines => lines.map(line => line.textContent.trim()).join("\n"));
    assert.equal(printed, copied);
  });

  test("Screen Test advances by keyboard and enlarges the current capture", async (t) => {
    const p = await visit(t, "/demos/screen-test/", 390);
    await p.locator('[aria-current="step"]').press("ArrowRight");
    assert.equal(await p.locator("figure.active h3").textContent(), "Save the plan");
    const open = p.locator("figure.active [data-zoom]");
    await open.press("Enter");
    assert.equal(await p.locator("#viewer[open] img").getAttribute("src"), await open.evaluate(a => a.href));
    await checkPage(p);
    await p.locator(".magnify").press("Enter");
    await p.locator("#viewer img.native").waitFor();
    await p.keyboard.press("Escape");
    await p.locator("#viewer").waitFor({ state: "hidden" });
    assert.ok(await open.evaluate(a => a === document.activeElement));
  });

  test("Aftertalk keeps session dates and calendar files tied to the same instants", async (t) => {
    const p = await visit(t, "/demos/aftertalk/#edition-overnight.midnight", 390);
    const time = p.locator(".session:target time").first();
    assert.equal(await time.textContent(), "00:15");
    await p.locator("select:visible").selectOption("UTC");
    assert.equal(await time.textContent(), "17:15");
    assert.match(await p.locator(".session:target .dayline").textContent(), /26 Mar/);
    const links = await p.locator(".session a[download]").evaluateAll(nodes => nodes.map(a => {
      const row = a.closest(".session");
      return { id: row.id, path: a.pathname, ...row.querySelector(".hours").dataset };
    }));
    assert.equal(links.length, 5);
    const stamp = date => new Date(date).toISOString().replace(/[-:]/g, "").replace(".000", "");
    for (const { id, path, start, end } of links) {
      const text = await p.evaluate(async path => (await fetch(path)).text(), path);
      if (path.endsWith(".ics")) {
        assert.equal(path, "/demos/aftertalk/calendar/" + id + ".ics");
        assert.ok(text.includes("UID:" + id + "@aftertalk.example\r\n"));
        assert.ok(text.includes("DTSTART:" + stamp(start) + "\r\nDTEND:" + stamp(end) + "\r\n"));
      } else {
        assert.match(path, /^\/demos\/aftertalk\/assets\//);
        assert.match(text, /^Aftertalk 17/);
      }
    }
  });

  test("Aftertalk’s date poster leaves the header link clickable on wide screens", async t => {
    const p = await visit(t, "/demos/aftertalk/", 1920);
    const title = p.locator("h1 a");
    await p.evaluate(() => document.fonts.ready);
    assert.ok(await title.evaluate(link => {
      const { x, y, width, height } = link.getBoundingClientRect();
      return link.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }));
  });

  test("Aftertalk identifies which archived talks have materials before opening them", async (t) => {
    const p = await visit(t, "/demos/aftertalk/", 390);
    await p.locator('header [href="#editions"]').press("Enter");
    const edition = p.locator('#editions [href="#edition-off-grid"]');
    assert.equal(await edition.locator(".materials").textContent(), "Slides · Transcript");
    assert.equal(await p.locator("#editions .materials").count(), 1);
    await edition.press("Enter");
    await p.locator(".past:visible").waitFor();
    assert.deepEqual(await p.locator(".past:visible a[download]").allTextContents(), ["Slides", "Transcript"]);
    await checkPage(p);
  });

  test("Cutaway credits both statements in a correction and leaves missing evidence empty", async (t) => {
    const p = await visit(t, "/demos/cutaway/", 390);
    const disclosure = p.getByRole("main").getByText("Recorded examples only. No live processing.");
    assert.ok(await disclosure.isVisible());
    await p.locator('#juice [href="#juice.orange"]').press("Enter");
    const proof = p.locator(".proof:visible");
    assert.deepEqual(await proof.locator("mark").allTextContents(), [
      "three crates of oranges", "Make that four crates of oranges instead",
    ]);
    await p.locator('.switcher [href="#cafe"]').press("Enter");
    await p.locator('#cafe [href="#cafe.time"]').press("Enter");
    assert.ok(await disclosure.isVisible());
    assert.equal(await proof.locator("mark").count(), 0);
    assert.equal(await proof.locator(".missing").textContent(), "No matching phrase");
    await checkPage(p);
  });

  test("Bench Check carries only shared checks between kits and offers a no-device route", async (t) => {
    const p = await visit(t, "/demos/bench-check/#check.river.recorder.take", 390);
    await p.locator('[data-task="take"]').press("Space");
    await p.locator('[data-task="phones"]:visible').press("Space");
    assert.equal(await p.locator("[data-progress]:visible").textContent(), "1 of 3 required");
    await p.locator('[data-path="managed"]').press("Enter");
    assert.equal(await p.locator("input:checked:visible").getAttribute("data-task"), "phones");
    assert.equal(await p.locator("[data-progress]:visible").textContent(), "0 of 2 required");
    await p.locator('[data-path="other"]').press("Enter");
    assert.equal(await p.locator("input:visible").count(), 0);
    await p.locator(".alt a").press("Enter");
    await p.locator("aside:target:focus").waitFor();
    assert.match(await p.locator(".desk").innerText(), /Room 2/);
  });

  test("Aftertalk opens the programme time menu without changing times on Escape", async t => {
    const p = await visit(t, "/demos/aftertalk/", 1280);
    const control = p.getByRole("combobox", { name: "Session time zone" });
    assert.ok((await control.boundingBox()).height >= 44);
    const time = p.locator(".session:visible time").first();
    const venue = await time.textContent();
    await control.evaluate(el => el.scrollIntoView({ block: "center" }));
    if (await p.evaluate(() => CSS.supports("appearance: base-select") && CSS.supports("selector(select::picker(select))"))) {
      assert.equal(await control.evaluate(el => getComputedStyle(el, "::picker(select)").appearance), "base-select");
      await control.press("Space");
      await p.keyboard.press("End");
      assert.ok(await control.evaluate(el => el.matches(":open")));
      await p.keyboard.press("Escape");
      assert.equal(await control.inputValue(), "venue");
      assert.equal(await time.textContent(), venue);
    }
    await control.selectOption("UTC");
    assert.match(await p.locator(".zone:visible").innerText(), /Session times in UTC/);
    await control.selectOption("venue");
    assert.equal(await time.textContent(), venue);
  });

  test("Bench Check offers clearing only for marked tasks, including optional ones", async t => {
    const p = await visit(t, "/demos/bench-check/", 390);
    const clear = p.getByRole("button", { name: "Clear checks" });
    assert.ok(await clear.isDisabled());
    await p.locator('[data-task="phones"]:visible').press("Space");
    assert.ok(await clear.isEnabled());
    await p.locator('[data-path="managed"]').press("Enter");
    assert.ok(await clear.isEnabled());
    await clear.press("Enter");
    assert.ok(await clear.isDisabled());
    assert.equal(await p.locator("input:checked:visible").count(), 0);
    await p.locator('[data-path="other"]').press("Enter");
    assert.equal(await clear.count(), 0);
  });

  test("In Scope counts other service drafts when deciding whether to enable reset", async t => {
    const p = await visit(t, "/demos/in-scope/", 320);
    const reset = p.getByRole("button", { name: "Reset all choices" });
    assert.ok(await reset.isDisabled());
    await p.locator("#one-page-blog").press("Space");
    assert.ok(await reset.isEnabled());
    await p.locator("#one-page-blog").press("Space");
    assert.ok(await reset.isDisabled());
    await p.locator('input[value="shop"]').press("Space");
    await p.locator("#note-shop").fill("A second language");
    await p.locator('input[value="one-page"]').press("Space");
    assert.ok(await reset.isEnabled());
    await reset.press("Enter");
    assert.equal(await p.locator("#note-shop").inputValue(), "");
    assert.ok(await reset.isDisabled());
  });
}
