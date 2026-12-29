const types = {
  feat: "enhancement", fix: "bug", docs: "documentation", perf: "performance",
  refactor: "refactor", test: "testing", ci: "ci", build: "build",
  chore: "maintenance", style: "style", revert: "revert",
};
const areas = {
  "area:showcase": /^showcase\//,
  "area:templates": /^templates\//,
  "area:documentation": /^docs\/|(^|\/)(README|CONTRIBUTING|SECURITY|TESTING|ARTWORK|ASSETS|ORIGINS)\.md$|^LICENSE$/,
  "area:testing": /^tests\//,
  "area:ci": /^\.github\//,
  "area:tooling": /^(scripts\/|config\/|package(-lock)?\.json$|eslint\.config\.mjs$)/,
};
const managed = new Set([...Object.values(types), ...Object.keys(areas)]);

export function classify(title, files) {
  const type = /^([a-z]+)(?:\([\w./-]+\))?!?:[ \t]+\S/i.exec(title)?.[1].toLowerCase();
  const labels = Object.hasOwn(types, type) ? [types[type]] : [];
  for (const [area, pattern] of Object.entries(areas)) {
    if (files.some(file => pattern.test(file.filename) || pattern.test(file.previous_filename ?? ""))) {
      labels.push(area);
    }
  }
  return labels;
}

async function updateLabels(github, repo, number, desired) {
  const { issues } = github.rest;
  const issue = { ...repo, issue_number: number };
  const labels = await github.paginate(issues.listLabelsOnIssue, { ...issue, per_page: 100 });
  const current = new Set(labels.map(label => label.name));
  const add = desired.filter(name => !current.has(name));
  const stale = [...current].filter(name => managed.has(name) && !desired.includes(name));

  // Even a type or area can be assigned manually. Leave it alone unless the
  // last recorded change to that label was an addition by GitHub Actions.
  const events = stale.length ? await github.paginate(issues.listEvents, { ...issue, per_page: 100 }) : [];
  const remove = stale.filter(name => {
    const last = events.findLast(event => event.label?.name === name);
    return last?.event === "labeled" && last.actor?.login === "github-actions[bot]";
  });

  if (add.length) {
    const available = await github.paginate(issues.listLabelsForRepo, { ...repo, per_page: 100 });
    const missing = add.filter(name => !available.some(label => label.name === name));
    if (missing.length) throw new Error("Create the missing repository labels first: " + missing.join(", "));
    await issues.addLabels({ ...issue, labels: add });
  }
  for (const name of remove) {
    await issues.removeLabel({ ...issue, name });
  }
}

export async function syncLabels(github, { repo, payload }) {
  const run = payload.workflow_run;
  // Fork runs can omit pull_requests, and an older request can finish last.
  // Always reconcile the current open PRs for this exact source branch.
  if (run.event !== "pull_request" || !run.head_repository) return;
  const { pulls } = github.rest;
  const matches = await github.paginate(pulls.list, {
    ...repo, state: "open", head: run.head_repository.owner.login + ":" + run.head_branch, per_page: 100,
  });
  const sameBranch = ({ head }) => head.repo?.id === run.head_repository.id && head.ref === run.head_branch;
  for (const match of matches) {
    if (!sameBranch(match)) continue;
    const pull = { ...repo, pull_number: match.number };
    const files = await github.paginate(pulls.listFiles, { ...pull, per_page: 100 });
    const { data } = await pulls.get(pull);
    if (data.state !== "open" || !sameBranch(data) ||
      data.head.sha !== match.head.sha || data.base.sha !== match.base.sha) continue;
    // GitHub caps the REST file list at 3,000 entries, even with pagination.
    if (files.length !== data.changed_files || new Set(files.map(file => file.filename)).size !== files.length) {
      throw new Error("Incomplete file list for PR #" + match.number);
    }
    await updateLabels(github, repo, match.number, classify(data.title, files));
  }
}
