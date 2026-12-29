import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { parse } from "parse5";
import { catalog, slugs } from "./catalog.mjs";

const publicPages = ["", ...slugs.map(slug => "portfolios/" + slug + "/")];

// Parse without executing scripts or requesting any external resources.
function* walk(node) {
  // Only the head title names the document. Inline SVGs can have their own titles.
  if (node.tagName === "title" && node.parentNode?.tagName !== "head") return;
  if (node.tagName) {
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
    if (node.tagName === "title" || attrs.type === "application/ld+json")
      attrs.text = node.childNodes.map(child => child.value).join("");
    yield { tag: node.tagName, ...attrs };
  }
  if (node.content) yield* walk(node.content);
  for (const child of node.childNodes ?? []) yield* walk(child);
}

export function elements(html) {
  return walk(parse(html));
}

function checkMetadata(tags, site, path, root, data) {
  const slug = path.split("/")[1];
  const item = catalog.find(entry => entry.slug === slug);
  const image = item ? "previews/" + slug + ".jpg" : "folio-parade.jpg";
  const meta = key => tags.filter(t => t.tag === "meta" && (t.property || t.name) === key).map(t => t.content);
  const graph = JSON.parse(data.text);
  assert.equal(graph["@context"], "https://schema.org");
  const node = type => graph["@graph"].find(entry => entry["@type"] === type);
  const page = node(item ? "WebPage" : "CollectionPage");
  assert.equal(page.url, site + path);
  assert.equal(page.isPartOf["@id"], site + "#website");
  assert.ok(page.description && page.name, path);
  assert.deepEqual(tags.filter(t => t.tag === "title").map(t => t.text), [page.name]);
  assert.deepEqual(meta("description"), [page.description]);
  assert.deepEqual(meta("og:title"), [page.name]);
  assert.deepEqual(meta("og:description"), [page.description]);
  assert.deepEqual(meta("twitter:card"), ["summary_large_image"]);
  assert.deepEqual(meta("twitter:image"), [site + image]);
  assert.deepEqual(meta("og:image"), [site + image]);
  assert.equal(page.image, site + image);
  assert.ok(meta("og:image:alt")[0] && statSync(root + image).size, image);
  if (item) {
    assert.equal(page.mainEntity["@type"], "CreativeWork");
    assert.equal(page.mainEntity.name, item.name);
    assert.equal(page.mainEntity.encoding.contentUrl, site + "downloads/" + slug + ".zip");
    const trail = node("BreadcrumbList");
    assert.equal(trail["@id"], page.breadcrumb["@id"]);
    assert.deepEqual(trail.itemListElement.map(link => [link.position, link.name, link.item]),
      [[1, "Folio Parade", site], [2, item.name, page.url]]);
  } else {
    assert.equal(node("WebSite").url, site);
    assert.equal(page.mainEntity["@type"], "ItemList");
    assert.equal(page.mainEntity.numberOfItems, catalog.length);
    assert.deepEqual(page.mainEntity.itemListElement.map(link => [link.position, link.name, link.url]),
      catalog.map(({ name, slug }, i) => [i + 1, name, site + "portfolios/" + slug + "/"]));
  }
}

export function checkGallery(root, site, repository) {
  const read = path => readFileSync(root + path, "utf8");
  const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), site ? publicPages.map(path => site + path).sort() : []);
  assert.match(read("robots.txt"), /^User-agent: \*\nAllow: \/\n/);
  assert.doesNotMatch(read("robots.txt"), /^Disallow:/im);
  assert.deepEqual(read("robots.txt").split("\n").filter(line => line.startsWith("Sitemap:")),
    site ? ["Sitemap: " + site + "sitemap.xml"] : []);
  const head = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const pages = [...publicPages, ...slugs.map(slug => "templates/" + slug + "/"), "404.html", "about/"];
  const titles = new Set();
  const descriptions = new Set();
  for (const path of pages) {
    const tags = [...elements(read(path === "404.html" ? path : path + "index.html"))];
    const indexed = site && publicPages.includes(path);
    if (!repository) assert.ok(!tags.some(t => t.href?.startsWith("https://github.com/")), path);
    const expected = indexed ? [site + path] : [];
    assert.deepEqual(tags.filter(t => t.rel === "canonical").map(t => t.href), expected, path);
    assert.deepEqual(tags.filter(t => t.property === "og:url").map(t => t.content), expected, path);
    assert.deepEqual(tags.filter(t => t.name === "robots").map(t => t.content), indexed ? [] : ["noindex"], path);
    const data = tags.filter(t => t.type === "application/ld+json");
    assert.equal(data.length, indexed ? 1 : 0, path);
    if (indexed) checkMetadata(tags, site, path, root, data[0]);
    const title = tags.filter(t => t.tag === "title").map(t => t.text);
    const description = tags.filter(t => t.name === "description").map(t => t.content);
    assert.ok(title.length === 1 && title[0]?.trim() && !titles.has(title[0]), path);
    assert.ok(description.length === 1 && description[0]?.trim() && !descriptions.has(description[0]), path);
    titles.add(title[0]);
    descriptions.add(description[0]);
    if (path === "about/") {
      for (const id of ["privacy", "usage"]) assert.ok(tags.some(t => t.id === id));
      assert.equal(tags.some(t => t.id === "feedback"), !!repository);
      assert.equal(tags.some(t => t.href === repository + "/issues/new/choose"), !!repository);
      continue;
    }
    if (!path || path === "404.html") continue;
    const slug = path.split("/")[1];
    const sources = tags.filter(t => t.tag === "a" && t.href?.includes("/tree/")).map(t => t.href);
    assert.deepEqual(sources, repository ? [`${repository}/tree/${head}/templates/${slug}`] : [], path);
    const guides = tags.filter(t => t.tag === "a" && t.href?.includes("/blob/")).map(t => t.href);
    assert.deepEqual(guides, repository && path.startsWith("portfolios/")
      ? [`${repository}/blob/${head}/templates/${slug}/README.md`] : [], path);
    assert.deepEqual(tags.filter(t => t.download !== undefined).map(t => t.href), ["/downloads/" + slug + ".zip"], path);
  }
}
