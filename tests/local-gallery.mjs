// Check the unconfigured gallery without a second build of the starter demos.
// Run before starting the preview servers so Astro has exclusive cache access.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { resolve, sep } from "node:path";
import { checkGallery } from "./gallery.mjs";
import site from "../config/site.json" with { type: "json" };

// Astro renames generated assets. The output must share its filesystem.
const scratch = resolve("showcase", "test-results");
mkdirSync(scratch, { recursive: true });
const output = mkdtempSync(resolve(scratch, "local-"));
try {
  execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", output], {
    cwd: "showcase", stdio: "inherit",
    env: { ...process.env, SITE_URL: "", PUBLIC_REPOSITORY_URL: "", PUBLIC_SOURCE_REF: "", PUBLIC_SOURCE_LINKS: "" },
  });
  checkGallery(output + sep, "", "");
  // The main suite checks the deployed variant. Exercise the other visibility
  // setting here without rebuilding the starters or overwriting the tested site.
  const showSource = process.env.PUBLIC_SOURCE_LINKS === "false";
  const head = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", output], {
    cwd: "showcase", stdio: "inherit",
    env: { ...process.env, SITE_URL: site.origin, PUBLIC_REPOSITORY_URL: site.repository,
      PUBLIC_SOURCE_LINKS: String(showSource), PUBLIC_SOURCE_REF: head },
  });
  checkGallery(output + sep, site.origin + "/", showSource ? site.repository : "");
} finally {
  rmSync(output, { recursive: true, force: true });
}
