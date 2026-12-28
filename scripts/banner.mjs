// Render the README and social cover from the same files used by the gallery.
import { readFileSync, readdirSync } from "node:fs";
import { chromium } from "playwright";

const asset = (file, type) =>
  "data:" + type + ";base64," + readFileSync("showcase/public/" + file).toString("base64");
const count = readdirSync("templates", { withFileTypes: true })
  .filter((dir) => dir.isDirectory() && !dir.name.startsWith(".")).length;
const quantity = count === 40 ? "Forty" : String(count);

// Position each screenshot by its top left corner, from back to front.
const prints = [
  ["last-train-home", 684, -225, 615, 6],
  ["jam-parade", 532, 117, 657, -5],
  ["looseleaf", 729, 446, 576, 7],
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 640 },
    deviceScaleFactor: 2,
  });
  await page.setContent(`<!doctype html>
    <style>
      @font-face { font-family: DM; src: url(${asset("type/DMSans_700Bold.woff2", "font/woff2")}); font-weight: 700 }
      @font-face { font-family: Instrument; src: url(${asset("type/instrument-serif-latin-400-italic.woff2", "font/woff2")}); font-style: italic }
      body { margin: 0; background: #fbf7ec; color: #1b1c18; overflow: hidden; font: bold 40px/1 DM }
      header { display: flex; flex-direction: column; align-items: flex-start; gap: 30px;
               padding: 55px 0 0 60px; max-width: 460px;
               font-size: 140px; line-height: .86; letter-spacing: -.078em }
      aside { position: absolute; left: 66px; top: 449px; font-size: 48px; letter-spacing: -.055em }
      em { display: block; color: #bb310e; font: italic 54px/.95 Instrument; letter-spacing: -.04em }
      main img { position: absolute; transform-origin: 0 0; border-radius: 12px;
                 box-shadow: 0 0 0 1px #21150726, 0 10px 25px #21150746, 0 2px 7px #2115070f }
    </style>
    <header><img width="145" src="${asset("fan.svg", "image/svg+xml")}">Folio Parade</header>
    <aside>${quantity} free Astro<em>website templates.</em></aside>
    <main>${prints.map(([slug, x, y, width, angle]) =>
      `<img width="${width}" src="${asset("previews/" + slug + ".jpg", "image/jpeg")}"
            style="left:${x}px;top:${y}px;transform:rotate(${angle}deg)">`
    ).join("")}</main>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
    if ([...document.fonts].some((font) => font.status !== "loaded")) {
      throw Error("Check the gallery fonts before updating the cover.");
    }
  });
  await page.screenshot({ path: "showcase/public/folio-parade.jpg", quality: 91 });
} finally {
  await browser.close();
}
