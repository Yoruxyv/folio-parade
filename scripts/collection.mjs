import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { zipSync } from "fflate";

const folders = readdirSync("templates", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
  .map((entry) => entry.name);

function npm(cwd, args, base = "/") {
  const env = { ...process.env, ASTRO_BASE: base };
  // Demos that generate links to themselves need their own address within the gallery.
  if (base !== "/" && env.SITE_URL) env.SITE_URL = new URL(base, env.SITE_URL).href;
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
    cwd,
    stdio: "inherit",
    env,
  });
}

// Only package tracked source files. Keep local secrets, build output and tooling out of downloads.
function archive(folder, slug) {
  const files = execFileSync(
    "git",
    [
      "ls-files",
      "-z",
      "--",
      "public",
      "src",
      "tests",
      "package.json",
      "package-lock.json",
      "astro.config.mjs",
      "tsconfig.json",
      "LICENSE",
      "README.md",
      "ARTWORK.md",
      "ASSETS.md",
      "template.json",
      ".gitignore",
    ],
    { cwd: folder, encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean);
  if (!files.includes("src/pages/index.astro"))
    throw Error("Track the template files before building " + slug);
  const entries = Object.fromEntries(
    files.map((file) => [slug + "/" + file, readFileSync(folder + "/" + file)]),
  );
  // The same tracked files should produce the same ZIP across local and production builds.
  const zip = zipSync(entries, { level: 6, mtime: new Date(1980, 0, 1) });
  writeFileSync("showcase/dist/downloads/" + slug + ".zip", zip);
}

if (process.argv[2] === "install") {
  for (const folder of ["showcase", ...folders.map((name) => "templates/" + name)]) {
    npm(folder, ["ci", "--prefer-offline", "--no-audit", "--no-fund"]);
  }
} else if (process.argv[2] === "check") {
  for (const slug of folders) npm("templates/" + slug, ["run", "check"]);
} else if (process.argv[2] === "build") {
  process.env.PUBLIC_SOURCE_REF ||= execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  npm("showcase", ["run", "build"]);
  mkdirSync("showcase/dist/downloads", { recursive: true });
  for (const slug of folders) {
    const folder = "templates/" + slug;
    npm(folder, ["run", "build"], "/demos/" + slug + "/");
    const demo = "showcase/dist/demos/" + slug;
    cpSync(folder + "/dist", demo, { recursive: true });
    // Only the hosted examples are duplicates. Keep the owner's own build indexable.
    for (const name of readdirSync(demo, { recursive: true })) {
      if (!name.endsWith(".html")) continue;
      const file = demo + "/" + name;
      const html = readFileSync(file, "utf8");
      // Some starters already mark fictional sample content as noindex.
      if (/<meta\b[^>]*name=["']robots["'][^>]*\bnoindex\b/i.test(html)) continue;
      writeFileSync(file, html.replace(/<head>/i, '$&<meta name="robots" content="noindex">'));
    }
    archive(folder, slug);
  }
} else throw Error("Run npm run setup, npm run check or npm run build from the root.");
