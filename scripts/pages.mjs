import { appendFileSync, readFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

// The release target is fixed, independent of build settings and artifact contents.
export async function readProject({ CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token }) {
  if (!/^[a-f0-9]{32}$/i.test(account))
    throw new Error("Set the 32-character CLOUDFLARE_ACCOUNT_ID in GitHub Actions secrets.");
  if (!token || /\s/.test(token))
    throw new Error("Set CLOUDFLARE_API_TOKEN in GitHub Actions secrets.");

  // Never print request URLs, headers, response bodies or underlying fetch errors.
  const url = `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/folio-parade`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` }, redirect: "error", signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  if (!response) throw new Error("Cannot reach the Cloudflare Pages API. Check connectivity before retrying.");
  if (response.status === 401 || response.status === 403)
    throw new Error("Cloudflare denied access. Verify the API token has Cloudflare Pages Edit on the selected account.");
  if (!response.ok)
    throw new Error(`Pages lookup failed (HTTP ${response.status}). Check the account ID and the folio-parade project.`);
  const data = await response.json().catch(() => null);
  if (data?.success !== true || data.result?.name !== "folio-parade")
    throw new Error("Cloudflare did not return the folio-parade project. Check the configured account.");
  const project = data.result;
  if (project.production_branch !== "main")
    throw new Error("Set the folio-parade production branch to main.");
  const { source } = project;
  if (source != null && (typeof source !== "object" || Array.isArray(source) || source.type != null))
    throw new Error("Expected a Direct Upload project. Check the deployment source for folio-parade.");
  if (!Array.isArray(project.domains) || !project.domains.includes("templates.yoruxyv.dev"))
    throw new Error("Associate templates.yoruxyv.dev with folio-parade under Custom domains before enabling automatic deployment. See docs/hosting.md.");
  return project;
}

export function confirmed(deployment, id, sha) {
  return deployment?.id === id && deployment.environment === "production" &&
    deployment.deployment_trigger?.metadata?.commit_hash === sha &&
    deployment.latest_stage?.name === "deploy" && deployment.latest_stage.status === "success";
}

function deploymentId() {
  try {
    for (const line of readFileSync(process.env.WRANGLER_OUTPUT_FILE_PATH, "utf8").trim().split("\n")) {
      const record = JSON.parse(line);
      if (record.type === "pages-deploy" && /^[a-z0-9-]+$/i.test(record.deployment_id ?? ""))
        return record.deployment_id;
    }
  } catch {
    // Malformed output can contain sensitive data. Report only the missing confirmation.
  }
  throw new Error("Wrangler returned no usable deployment ID. Check Pages deployments before retrying.");
}

// Wrangler can exit successfully before Pages has made this revision live.
async function confirm() {
  const id = deploymentId();
  const sha = process.env.GITHUB_SHA;
  for (let attempt = 1; attempt <= 12; attempt++) {
    if (attempt > 1) await delay(5000);
    const project = await readProject(process.env).catch(error => {
      if (attempt === 12) throw new Error(`Cannot confirm production. ${error.message}`);
      return null;
    });
    if (confirmed(project?.canonical_deployment, id, sha)) {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Published ${sha} as Pages deployment ${id}.\n`);
      return;
    }
  }
  throw new Error("Pages did not confirm this revision as production. Check the deployment ID and commit in folio-parade before retrying.");
}

if (import.meta.main) {
  try {
    if (process.argv[2] === "preflight") await readProject(process.env);
    else if (process.argv[2] === "confirm") await confirm();
    else throw new Error("Expected preflight or confirm.");
  } catch (error) {
    console.error("::error::" + error.message);
    process.exitCode = 1;
  }
}
