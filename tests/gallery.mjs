import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parse } from "parse5";
import { slugs } from "./catalog.mjs";

const publicPages = ["", ...slugs.map(slug => "portfolios/" + slug + "/")];

// Parse without executing scripts or requesting any external resources.
function* walk(node) {
  if (node.tagName) yield { tag: node.tagName, ...Object.fromEntries(node.attrs.map(a => [a.name, a.value])) };
  if (node.content) yield* walk(node.content);
  for (const child of node.childNodes ?? []) yield* walk(child);
}

export function elements(html) {
  return walk(parse(html));
}

export function checkGallery(root, site, repository) {
  const read = path => readFileSync(root + path, "utf8");
  const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), site ? publicPages.map(path => site + path).sort() : []);
  assert.deepEqual(read("robots.txt").split("\n").filter(line => line.startsWith("Sitemap:")),
    site ? ["Sitemap: " + site + "sitemap.xml"] : []);
  const head = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const pages = [...publicPages, ...slugs.map(slug => "templates/" + slug + "/")];
  for (const path of pages) {
    const tags = [...elements(read(path + "index.html"))];
    const indexed = site && publicPages.includes(path);
    const expected = indexed ? [site + path] : [];
    assert.deepEqual(tags.filter(t => t.rel === "canonical").map(t => t.href), expected, path);
    assert.deepEqual(tags.filter(t => t.property === "og:url").map(t => t.content), expected, path);
    assert.deepEqual(tags.filter(t => t.name === "robots").map(t => t.content), indexed ? [] : ["noindex"], path);
    if (indexed) assert.ok(tags.some(t => t.type === "application/ld+json"), path);
    if (!path) continue;
    const slug = path.split("/")[1];
    const sources = tags.filter(t => t.tag === "a" && t.href?.includes("/tree/")).map(t => t.href);
    assert.deepEqual(sources, repository ? [`${repository}/tree/${head}/templates/${slug}`] : [], path);
    assert.deepEqual(tags.filter(t => t.download !== undefined).map(t => t.href), ["/downloads/" + slug + ".zip"], path);
  }
}
