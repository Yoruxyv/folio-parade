import { defineConfig } from "astro/config";

// A local build must never advertise an unapproved hostname as canonical.
const site = process.env.SITE_URL?.trim() || undefined;
if (site) {
  const url = new URL(site);
  if (url.protocol !== "https:" || url.origin !== site.replace(/\/$/, ""))
    throw new Error("SITE_URL must be the HTTPS origin without a path.");
}

export default defineConfig({ site, trailingSlash: "always" });
