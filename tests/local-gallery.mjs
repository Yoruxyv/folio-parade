// Check the unconfigured gallery without a second build of forty demos.
// Run before starting the preview servers so Astro has exclusive cache access.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { resolve, sep } from "node:path";
import { checkGallery } from "./gallery.mjs";

// Astro renames generated assets. The output must share its filesystem.
const scratch = resolve("showcase", "test-results");
mkdirSync(scratch, { recursive: true });
const output = mkdtempSync(resolve(scratch, "local-"));
try {
  execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", output], {
    cwd: "showcase", stdio: "inherit",
    env: { ...process.env, SITE_URL: "", PUBLIC_REPOSITORY_URL: "", PUBLIC_SOURCE_REF: "" },
  });
  checkGallery(output + sep, "", "");
} finally {
  rmSync(output, { recursive: true, force: true });
}
