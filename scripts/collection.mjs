import { execFileSync, spawn } from "node:child_process";
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { zipSync } from "fflate";
import { assemble } from "./release.mjs";

const folders = readdirSync("templates", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
  .map((entry) => entry.name)
  .sort();

function npm(cwd, args, base = "/") {
  const env = { ...process.env, ASTRO_BASE: base };
  if (base !== "/" && env.SITE_URL) env.SITE_URL = new URL(base, env.SITE_URL).href;
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [process.env.npm_execpath, ...args], {
      cwd, stdio: "inherit", env,
    });
    child.once("error", fail);
    child.once("close", (code, signal) => {
      if (code === 0) done();
      else fail(new Error(`${cwd}: npm ${args.join(" ")} failed (${signal ?? code})`));
    });
  });
}

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trimEnd();
}

function checkSource(production) {
  const { SITE_URL, PUBLIC_REPOSITORY_URL, PUBLIC_SOURCE_REF } = process.env;
  if (process.env.PUBLIC_SOURCE_LINKS && !["true", "false"].includes(process.env.PUBLIC_SOURCE_LINKS))
    throw new Error("Set PUBLIC_SOURCE_LINKS to true or false.");
  if (production && (!SITE_URL?.trim() || !PUBLIC_REPOSITORY_URL?.trim()))
    throw new Error("Production requires SITE_URL and PUBLIC_REPOSITORY_URL. See production.env.");
  if (PUBLIC_REPOSITORY_URL && !/^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(PUBLIC_REPOSITORY_URL))
    throw new Error("Use a GitHub repository URL such as https://github.com/owner/repository");
  // Do not let a showcase-local .env silently opt a local build into source links.
  process.env.PUBLIC_REPOSITORY_URL = PUBLIC_REPOSITORY_URL || "";
  // Astro copies public files even when Git ignores them. Check source globs too.
  // Ordinary Git pathspec stars can cross slashes and match node_modules/*/src.
  const untracked = git("ls-files", "--others", "--", ":(glob)templates/*/public/**",
    ":(glob)templates/*/src/**", "showcase/public/", "showcase/src/");
  if (untracked) throw new Error("Untracked or ignored build inputs. Inspect these files before building:\n" + untracked);
  const head = git("rev-parse", "HEAD");
  if (PUBLIC_SOURCE_REF && PUBLIC_SOURCE_REF !== head)
    throw new Error("Remove PUBLIC_SOURCE_REF or set it to the full checked-out commit.");
  if (PUBLIC_REPOSITORY_URL && git("status", "--porcelain", "--", "templates", "showcase"))
    throw new Error("Source links require clean templates and showcase files. Commit changes or run a local build without PUBLIC_REPOSITORY_URL.");
  process.env.PUBLIC_SOURCE_REF = head;
}

// New source must be staged so the downloadable project can reproduce the demo.
function sources() {
  const files = git("ls-files", "-z", "--", "templates").split("\0").filter(Boolean);
  const extra = git("ls-files", "-o", "--exclude-standard", "--", "templates");
  if (extra) throw new Error("Stage new template files or move them outside templates:\n" + extra);
  if (folders.length !== 40) throw new Error("Expected 40 starter directories, found " + folders.length);
  const numbers = new Set();
  const projects = new Map();
  for (const slug of folders) {
    const prefix = `templates/${slug}/`;
    const names = files.filter(file => file.startsWith(prefix)).map(file => file.slice(prefix.length));
    for (const name of ["package.json", "package-lock.json", "astro.config.mjs", "tsconfig.json",
      "template.json", "src/pages/index.astro", "LICENSE", "README.md"]) {
      if (!names.includes(name)) throw new Error("Missing tracked file: " + prefix + name);
    }
    const { number } = JSON.parse(readFileSync(prefix + "template.json", "utf8"));
    const { name } = JSON.parse(readFileSync(prefix + "package.json", "utf8"));
    if (name !== slug || !/^[a-z0-9-]+$/.test(slug) || !Number.isInteger(number) ||
        number < 1 || number > folders.length || numbers.has(number))
      throw new Error("Check package name and unique template number in " + prefix);
    numbers.add(number);
    projects.set(slug, names);
  }
  return projects;
}

function archive(output, slug, names) {
  const entries = {};
  for (const name of names) {
    const file = `templates/${slug}/${name}`;
    if (!/^(?:(?:src|public|tests)\/.+|package(?:-lock)?\.json|astro\.config\.mjs|tsconfig\.json|LICENSE|(?:README|ARTWORK|ASSETS)\.md|template\.json|\.gitignore)$/.test(name)
        || !lstatSync(file).isFile())
      throw new Error("Unexpected starter archive input: " + file);
    entries[slug + "/" + name] = readFileSync(file);
  }
  // Fixed order and local DOS epoch keep timestamps out of the ZIP identity.
  const bytes = zipSync(entries, { level: 6, mtime: new Date(1980, 0, 1) });
  writeFileSync(join(output, "downloads", slug + ".zip"), bytes, { flag: "wx" });
}

function page(root, name) {
  const file = join(root, name, "index.html");
  const html = readFileSync(file, "utf8");
  if (!html.includes("</html>")) throw new Error("Incomplete page: " + file);
  return html;
}

function checkGallery(root, slug) {
  const guide = page(root, "portfolios/" + slug);
  const preview = page(root, "templates/" + slug);
  const repo = process.env.PUBLIC_SOURCE_LINKS === "false" ? "" : process.env.PUBLIC_REPOSITORY_URL?.replace(/\/$/, "");
  const source = `${repo}/tree/${process.env.PUBLIC_SOURCE_REF}/templates/${slug}`;
  if (!guide.includes(`href="/downloads/${slug}.zip"`) || !preview.includes(`src="/demos/${slug}/"`)
      || (repo && (!guide.includes(source) || !preview.includes(source))))
    throw new Error("Check download, preview and source links for " + slug);
  // Related starters also have thumbnails on each guide.
  const images = new Set(guide.match(new RegExp(`/previews/${slug}[\\w.-]*\\.(?:avif|webp|jpg)`, "g")));
  if (images.size !== 13) throw new Error("Expected desktop and phone previews for " + slug);
  for (const image of images) {
    if (!lstatSync(join(root, image)).size)
      throw new Error("Check preview " + image);
  }
}

function excludeDemoFromIndex(demo) {
  for (const name of readdirSync(demo, { recursive: true })) {
    if (!name.endsWith(".html")) continue;
    const file = join(demo, name);
    // A starter may emit a canonical for its owner. Only strip it in the hosted copy.
    const original = readFileSync(file, "utf8");
    let html = original.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi, "");
    if (!/<meta\b[^>]*name=["']robots["'][^>]*\bnoindex\b/i.test(html)) {
      if (!/<head>/i.test(html)) throw new Error("Missing head in " + file);
      html = html.replace(/<head>/i, '$&<meta name="robots" content="noindex">');
    }
    if (html !== original) writeFileSync(file, html);
  }
}

async function build(root, check) {
  const production = process.argv[2] === "production";
  checkSource(production);
  const projects = sources();
  await npm("showcase", ["run", "build", "--", "--outDir", root]);
  check();
  page(root, "");
  for (const file of ["404.html", "_headers", "robots.txt", "sitemap.xml"]) {
    if (!lstatSync(join(root, file)).size) throw new Error("Missing hosting output: " + file);
  }
  for (const slug of folders) checkGallery(root, slug);
  mkdirSync(join(root, "downloads"));
  mkdirSync(join(root, "demos"));
  for (const [slug, names] of projects) {
    const demo = join(root, "demos", slug);
    await npm("templates/" + slug, ["run", "build", "--", "--outDir", demo], "/demos/" + slug + "/");
    check();
    page(demo, "");
    excludeDemoFromIndex(demo);
    archive(root, slug, names);
  }
  checkSource(production);
}

// Only independent working directories overlap. Settle the entire pair on
// failure before returning control to a caller that might start another run.
async function runProjects(args) {
  const projects = ["showcase", ...folders.map(name => "templates/" + name)];
  const size = process.argv.includes("--parallel") ? 2 : 1;
  for (let i = 0; i < projects.length; i += size) {
    const pair = projects.slice(i, i + size);
    const results = await Promise.allSettled(pair.map(async folder => {
      const start = performance.now();
      await npm(folder, args);
      console.log(`${folder} ${process.argv[2]} in ${Math.round(performance.now() - start)} ms`);
    }));
    const errors = results.filter(r => r.status === "rejected").map(r => r.reason);
    if (errors.length) throw new AggregateError(errors, "Project command failed in " + pair.join(", "));
  }
}

const command = process.argv[2];
if (command === "install") {
  await runProjects(["ci", "--prefer-offline", "--no-audit", "--no-fund"]);
} else if (command === "check") {
  await runProjects(["run", "check"]);
} else if (command === "build" || command === "production") {
  await assemble(resolve("showcase"), build);
} else throw Error("Run npm run setup, npm run check or npm run build from the root.");
