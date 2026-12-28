import { rmSync } from "node:fs";
import { defineConfig } from "astro/config";
import { reels } from "./src/data/reels.ts";

export default defineConfig({
  base: process.env.ASTRO_BASE || "/",
  trailingSlash: "always",
  integrations: [{
    name: "dailies-sample-media",
    hooks: {
      "astro:build:done": ({ dir }) => {
        // Astro copies all of public/. Only remove unused Umbra files from the build.
        const used = new Set(reels.flatMap(({ video, alternate, poster }) => [video, alternate, poster]));
        for (const file of ["umbra.mp4", "umbra.webm", "f0.webp"]) {
          if (!used.has(file)) rmSync(new URL("assets/" + file, dir), { force: true });
        }
      },
    },
  }],
});
