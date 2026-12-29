// Loaded only by the collection's production build and its matching tests.
import site from "../config/site.json" with { type: "json" };

if (new URL(site.origin).origin !== site.origin || !site.origin.startsWith("https://"))
  throw new Error("Set origin in config/site.json to an HTTPS origin without a path.");
if (!/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(site.repository))
  throw new Error("Set repository in config/site.json to the GitHub repository URL.");

// A shell override intended for a standalone starter must not change a release.
for (const [name, value] of Object.entries({ SITE_URL: site.origin, PUBLIC_REPOSITORY_URL: site.repository })) {
  if (process.env[name] !== undefined && process.env[name] !== value)
    throw new Error(`Unset ${name} before running production commands. See config/site.json.`);
  process.env[name] = value;
}
// CI supplies the repository visibility. Local production builds model the public site.
process.env.PUBLIC_SOURCE_LINKS ??= "true";
if (!["true", "false"].includes(process.env.PUBLIC_SOURCE_LINKS))
  throw new Error("Set PUBLIC_SOURCE_LINKS to true or false.");
