import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { unzipSync } from "fflate";
import { checkGallery, elements } from "./gallery.mjs";
import { alternatives } from "../showcase/src/discovery.ts";
import { singleFile } from "../showcase/src/guide.ts";
import { catalog, editable, slugs } from "./catalog.mjs";

for (const { slug, file } of catalog) {
  test(slug + " ships a standalone source archive", () => {
    // The extracted object alone would hide a repeated ZIP entry.
    const names = [];
    const files = unzipSync(readFileSync("showcase/dist/downloads/" + slug + ".zip"), {
      filter({ name }) {
        names.push(name);
        return true;
      },
    });
    assert.equal(new Set(names.map(name => name.toLowerCase())).size, names.length,
      slug + " contains duplicate or case-colliding paths");
    const tracked = execFileSync("git", ["ls-files", "-z"], {
      cwd: "templates/" + slug,
      encoding: "utf8",
    })
      .split("\0")
      .filter(Boolean);
    assert.deepEqual(names.sort(), tracked.map((name) => slug + "/" + name).sort());
    const data = singleFile[slug]
      ? [editable(slug, file), singleFile[slug].credits]
      : ["src/data/profile.ts", editable(slug, file)];
    for (const filename of [...data, "LICENSE", "README.md", "package-lock.json", "template.json", "src/pages/404.astro"]) {
      assert.ok(files[slug + "/" + filename]?.length, slug + " is missing " + filename);
    }
    for (const name of tracked) {
      assert.deepEqual(
        Buffer.from(files[slug + "/" + name]),
        readFileSync("templates/" + slug + "/" + name),
        name,
      );
    }
    assert.ok(
      Object.keys(files).every(
        (path) =>
          path.startsWith(slug + "/") && !/(^|\/)(\.env|node_modules|dist|\.git\/|\.astro\/)/.test(path),
      ),
    );
  });
}

test("every starter is reachable from another guide", () => {
  const destinations = new Set(catalog.flatMap(item => alternatives(item.slug, item.related)));
  assert.deepEqual(slugs.filter(slug => !destinations.has(slug)), []);
});

test("the bundled train texture and paper pass the starter's own regression tests", (t) => {
  // Run the standalone suite against the actual release. A previous build
  // in the starter's dist could be stale, and a clean checkout has none.
  const cwd = mkdtempSync(join(tmpdir(), "train-release-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  cpSync("showcase/dist/demos/last-train-home", join(cwd, "dist"), { recursive: true });
  cpSync("templates/last-train-home/src/art", join(cwd, "src/art"), { recursive: true });
  const suite = resolve("templates/last-train-home/tests/surfaces.test.mjs");
  // A recursive invocation with NODE_TEST_CONTEXT set would silently skip the child suite.
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const report = execFileSync(process.execPath, ["--test", "--test-reporter=tap", suite], {
    cwd, env, encoding: "utf8",
  });
  assert.match(report, /^# pass 3$/m);
  assert.match(report, /^# skipped 0$/m);
});

const root = "showcase/dist/";
const read = path => readFileSync(root + path, "utf8");
const site = process.env.SITE_URL ? new URL("/", process.env.SITE_URL).href : "";

test("the sitemap excludes preview tools and hosted demonstration copies", () => {
  const repo = process.env.PUBLIC_SOURCE_LINKS === "false" ? "" : process.env.PUBLIC_REPOSITORY_URL;
  checkGallery(root, site, repo?.replace(/\/$/, ""));
});

test("hosted demos have local icons and metadata and stay out of the index", () => {
  for (const path of readdirSync(root + "demos", { recursive: true })) {
    if (!path.endsWith(".html")) continue;
    assert.ok(!path.endsWith("404.html"), "Hosted demos should use the gallery’s 404 page");
    const tags = [...elements(read("demos/" + path))];
    const home = "/demos/" + path.split(/[\\/]/)[0] + "/";
    assert.ok(tags.find(t => t.tag === "html")?.lang, path);
    assert.ok(tags.find(t => t.tag === "title")?.text.trim(), path);
    assert.ok(tags.find(t => t.name === "description")?.content?.trim(), path);
    const icon = tags.find(t => t.rel === "icon")?.href;
    assert.ok(icon, path + " favicon");
    const url = new URL(icon, "https://local.invalid/demos/" + path);
    assert.equal(url.origin, "https://local.invalid", path);
    assert.ok(url.pathname.startsWith(home), path);
    for (const tag of tags.filter(t => ["og:url", "og:image"].includes(t.property))) {
      const share = new URL(tag.content);
      assert.equal(share.protocol, "https:", path);
      assert.ok(!share.hostname.endsWith(".example"), path + " " + tag.property);
    }
    assert.ok(tags.some(t => t.name === "robots" && t.content === "noindex"), path);
    assert.ok(!tags.some(t => t.rel === "canonical" || t.type === "application/ld+json"), path);
  }
});

test("the deployable directory contains only public files and scopes indexing exclusions", () => {
  const headers = read("_headers");
  assert.equal(read("license.txt"), readFileSync("LICENSE", "utf8"));
  assert.match(headers, /media-src 'self' blob:/);
  assert.match(headers, /^ +X-Content-Type-Options: nosniff$/m);
  assert.match(headers, /frame-ancestors 'self'/);
  assert.match(headers, /font-src 'self' data:/, "Copy Night embeds a specimen font");
  assert.match(headers, /worker-src 'self' blob:/);
  assert.match(headers, /\/downloads\/\*\s+X-Robots-Tag: noindex\s+Content-Disposition: attachment/);
  const excluded = headers.split(/^(?=\/|https:)/m).filter(rule => /X-Robots-Tag/i.test(rule));
  assert.deepEqual(excluded.map(rule => rule.split("\n")[0]).sort(), [
    "/demos/*", "/downloads/*", "/templates/*", "https://:project.pages.dev/*", "https://:version.:project.pages.dev/*",
  ]);
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    assert.ok(entry.isDirectory() || entry.isFile(), entry.name);
    assert.doesNotMatch(entry.name, /^\.|\.map$|^node_modules$|\.env(?:\.|$)|^\.dev\.vars|^_worker\.js$/i);
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    if (/\.(html|js|css|xml|svg|txt)$/.test(file))
      assert.doesNotMatch(readFileSync(file, "utf8"), /https?:\/\/(?:localhost\b|127\.0\.0\.1\b|[\w.-]+\.(?:pages\.dev|netlify\.app|vercel\.app)\b)/i, file);
  }
});

test("the release contains exactly one guide, preview, demo and ZIP per starter", () => {
  for (const folder of ["portfolios", "templates", "demos", "downloads"]) {
    const names = slugs.map(slug => folder === "downloads" ? slug + ".zip" : slug);
    assert.deepEqual(readdirSync(root + folder).sort(), names.sort(), folder);
    if (folder === "demos") {
      for (const slug of slugs) assert.match(read("demos/" + slug + "/index.html"), /<\/html>/i, slug);
    }
  }
});

test("generated HTML resolves local links, images and scripts in the combined site", () => {
  const paths = new Set(readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(root, join(entry.parentPath, entry.name)).replaceAll("\\", "/")));
  const origin = "https://collection.invalid";
  const missing = [];
  for (const path of paths) {
    if (!path.endsWith(".html")) continue;
    if (!path.startsWith("demos/") && !["404.html", "index.html", "about/index.html"].includes(path))
      assert.match(path, /^(portfolios|templates)\/[a-z0-9-]+\/index\.html$/, path);
    const base = new URL(path, origin);
    for (const tag of elements(read(path))) {
      if (tag.tag === "img") assert.ok(Object.hasOwn(tag, "alt"), path + " missing image alternative");
      const urls = [tag.href, tag.src, tag.poster, tag["data-src"]];
      // Gallery srcsets contain file URLs with optional width or density descriptors.
      if (tag.srcset && !tag.srcset.startsWith("data:"))
        urls.push(...tag.srcset.split(",").map(item => item.trim().split(/\s+/)[0]));
      for (const value of urls) {
        if (!value || value.startsWith("#")) continue;
        const url = new URL(value, base);
        if (url.origin !== origin && url.origin + "/" !== site) {
          if (url.protocol === "http:" || (url.protocol === "https:" && tag.tag !== "a" && tag.rel !== "canonical"))
            missing.push(path + " → unexpected external resource on " + tag.tag);
          continue;
        }
        const file = decodeURIComponent(url.pathname.slice(1));
        if (!paths.has(!file || file.endsWith("/") ? file + "index.html" : file))
          missing.push(path + " → " + value);
      }
    }
  }
  assert.deepEqual(missing, []);
});
