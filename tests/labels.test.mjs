import assert from "node:assert/strict";
import { test } from "node:test";
import { classify, syncLabels } from "../.github/labels.mjs";

test("conventional PR titles classify the change, including scopes and breaking changes", () => {
  for (const [type, label] of [
    ["feat", "enhancement"], ["fix", "bug"], ["docs", "documentation"], ["test", "testing"],
    ["perf", "performance"], ["chore", "maintenance"], ["refactor", "refactor"], ["ci", "ci"],
    ["build", "build"], ["style", "style"], ["revert", "revert"],
  ]) {
    assert.deepEqual(classify(type + ": change", []), [label]);
  }
  assert.deepEqual(classify("feat(templates/half-past)!: change menu format", []), ["enhancement"]);
  assert.deepEqual(classify("FIX!: handle empty data", []), ["bug"]);
  for (const title of ["", "Update docs", "fix: ", "fix(scope):oops", "constructor: foo", "fixes: typo"]) {
    assert.deepEqual(classify(title, []), []);
  }
});

test("areas cover both ends of renames and distinguish starter content from documentation", () => {
  const files = [
    { filename: "templates/sidecar/src/entries/bench.md" },
    { filename: "tests/labels.test.mjs", previous_filename: "showcase/test.mjs" },
    { filename: ".github/workflows/quality.yml" },
    { filename: "scripts/collection.mjs" },
    { filename: "unknown\ndocs/hosting.md" },
  ];
  assert.deepEqual(classify("Mixed changes", files).sort(),
    ["area:ci", "area:showcase", "area:templates", "area:testing", "area:tooling"]);
  assert.deepEqual(classify("docs: help", [{ filename: "templates/sidecar/README.md" }]).sort(),
    ["area:documentation", "area:templates", "documentation"]);
});

function fixture() {
  const run = {
    event: "pull_request", head_repository: { id: 13, owner: { login: "contributor" } },
    head_sha: "commit", head_branch: "edit/preview", pull_requests: [],
  };
  const repo = { owner: "owner", repo: "folio-parade" };
  const pull = {
    number: 32, title: "fix: improve preview", changed_files: 101, state: "open",
    head: { repo: { id: 13 }, ref: "edit/preview", sha: "commit" }, base: { sha: "base" },
  };
  const labels = new Set(["accessibility", "help wanted", "area:ci", "performance"]);
  const available = ["enhancement", "bug", "area:showcase", "area:templates"];
  const files = Array.from({ length: 100 }, (_, i) => ({ filename: "other/" + i }));
  files.push({ filename: "showcase/src/gallery.ts" });
  const events = [];
  const writes = [];
  function record(name, actor = "github-actions[bot]", event = "labeled") {
    events.push({ event, label: { name }, actor: { login: actor } });
  }
  const github = {
    async paginate(endpoint, input) {
      assert.equal(input.per_page, 100);
      return endpoint(input);
    },
    rest: {
      pulls: {
        list: ({ head, state }) => {
          assert.equal(head, "contributor:edit/preview");
          assert.equal(state, "open");
          return [structuredClone(pull)];
        },
        listFiles: () => files,
        get: () => ({ data: pull }),
      },
      issues: {
        listLabelsOnIssue: () => [...labels].map(name => ({ name })),
        listLabelsForRepo: () => available.map(name => ({ name })),
        listEvents: () => events,
        addLabels(input) {
          writes.push(input);
          for (const label of input.labels) {
            labels.add(label);
            record(label);
          }
        },
        removeLabel(input) {
          writes.push(input);
          labels.delete(input.name);
          record(input.name, "github-actions[bot]", "unlabeled");
        },
      },
    },
  };
  const sync = () => syncLabels(github, { repo, payload: { workflow_run: run } });
  return { sync, pull, run, labels, available, files, record, writes, github };
}

test("a fork PR follows title and file updates without churning or removing manual labels", async () => {
  const { sync, pull, files, labels, record, writes } = fixture();
  record("area:ci");
  record("area:ci", "maintainer", "unlabeled");
  record("area:ci", "maintainer");
  const manual = [...labels];
  await sync();
  assert.deepEqual(writes, [{
    owner: "owner", repo: "folio-parade", issue_number: 32, labels: ["bug", "area:showcase"],
  }]);
  await sync();
  assert.equal(writes.length, 1);
  pull.title = "feat: add a setting";
  files.at(-1).filename = "templates/bitfield/template.json";
  await sync();
  assert.deepEqual([...labels], [...manual, "enhancement", "area:templates"]);
  pull.title = "Work in progress";
  await sync();
  assert.deepEqual([...labels], [...manual, "area:templates"]);
});

test("incomplete file lists and missing repository labels fail before any mutation", async () => {
  const { sync, files, available, labels, record, writes, github } = fixture();
  labels.add("enhancement");
  record("enhancement");
  const last = files.pop();
  await assert.rejects(sync(), /Incomplete file list/);
  files.push(files[0]);
  await assert.rejects(sync(), /Incomplete file list/);
  files[files.length - 1] = last;
  available.splice(available.indexOf("bug"), 1);
  await assert.rejects(sync(), /missing repository labels.*bug/);
  github.rest.pulls.listFiles = () => { throw new Error("unavailable"); };
  await assert.rejects(sync(), /unavailable/);
  assert.deepEqual(writes, []);
});

test("out-of-order requests synchronize the latest open PR on the branch", async () => {
  const { sync, run, labels, writes } = fixture();
  run.head_sha = "earlier push";
  await sync();
  assert.ok(labels.has("bug") && labels.has("area:showcase"));
  await sync();
  assert.equal(writes.length, 1);
});

test("a head or base change while reading files prevents stale writes", async () => {
  for (const side of ["head", "base"]) {
    const { sync, github, pull, files, writes } = fixture();
    github.rest.pulls.listFiles = () => {
      pull[side].sha = "new commit";
      return files;
    };
    await sync();
    assert.deepEqual(writes, []);
  }
});

test("unrelated runs, other forks and closed PRs are ignored", async () => {
  const { sync, run, pull, writes } = fixture();
  run.event = "push";
  await sync();
  run.event = "pull_request";
  run.head_repository.id++;
  await sync();
  run.head_repository.id--;
  pull.state = "closed";
  await sync();
  assert.deepEqual(writes, []);
});
