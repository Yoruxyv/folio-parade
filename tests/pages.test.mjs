import assert from "node:assert/strict";
import { test } from "node:test";
import { confirmed, readProject } from "../scripts/pages.mjs";

const settings = { CLOUDFLARE_ACCOUNT_ID: "a".repeat(32), CLOUDFLARE_API_TOKEN: "test-only" };
const project = {
  name: "folio-parade", production_branch: "main", source: null,
  domains: ["folio-parade.pages.dev", "templates.yoruxyv.dev"],
};

test("Pages diagnoses credentials and API failures without disclosing response data", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => { throw new Error("sensitive"); });
  await assert.rejects(readProject({}), /CLOUDFLARE_ACCOUNT_ID/);
  await assert.rejects(readProject({ ...settings, CLOUDFLARE_API_TOKEN: "" }), /CLOUDFLARE_API_TOKEN/);
  assert.equal(request.mock.callCount(), 0);
  await assert.rejects(readProject(settings), /connectivity/);
  for (const status of [401, 403, 404]) {
    request.mock.mockImplementation(async () => new Response("sensitive", { status }));
    await assert.rejects(readProject(settings), error => {
      assert.match(error.message, status === 404 ? /account ID.*folio-parade/ : /token.*Pages Edit/);
      assert.doesNotMatch(error.message, /sensitive|test-only|a{32}/);
      return true;
    });
  }
});

test("Pages requires the existing Direct Upload project, production branch and custom domain", async t => {
  let result = project;
  const request = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true, result }));
  assert.deepEqual(await readProject(settings), project);
  assert.equal(request.mock.calls[0].arguments[0],
    `https://api.cloudflare.com/client/v4/accounts/${settings.CLOUDFLARE_ACCOUNT_ID}/pages/projects/folio-parade`);
  for (const [change, reason] of [
    [{ name: "other" }, /folio-parade project/],
    [{ production_branch: "other" }, /production branch to main/],
    [{ source: { type: "github" } }, /Direct Upload/],
    [{ source: "github" }, /Direct Upload/],
    [{ domains: ["folio-parade.pages.dev"] }, /Associate templates\.yoruxyv\.dev/],
    [{ domains: "templates.yoruxyv.dev" }, /Custom domains/],
  ]) {
    result = { ...project, ...change };
    await assert.rejects(readProject(settings), reason);
  }
});

test("Pages must confirm this exact deployment and revision in production", () => {
  const release = {
    id: "current", environment: "production",
    deployment_trigger: { metadata: { commit_hash: "commit" } },
    latest_stage: { name: "deploy", status: "success" },
  };
  assert.ok(confirmed(release, "current", "commit"));
  assert.ok(!confirmed(release, "older", "commit"));
  assert.ok(!confirmed(release, "current", "older"));
  assert.ok(!confirmed(undefined, "current", "commit"));
  assert.ok(!confirmed({ ...release, environment: "preview" }, "current", "commit"));
  assert.ok(!confirmed({ ...release, latest_stage: { name: "deploy", status: "pending" } }, "current", "commit"));
});
