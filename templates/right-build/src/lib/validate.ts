import { axes, key, type Build, type Profile, type Release } from "./catalogue";

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Right Build • ${message}`);
}
function checkLocal(raw: string) {
  check(raw === raw.trim() && !/[:?#\\]/.test(raw) && raw.split("/").every(part => part && !part.startsWith(".")), `Use a path relative to public/ for "${raw}".`);
}
function checkUrl(raw: string, local = false) {
  if (local && !raw.includes(":")) return checkLocal(raw);
  check(/^https:\/\//i.test(raw) && URL.canParse(raw), `Check the HTTPS address "${raw}".`);
  const url = new URL(raw);
  check(url.protocol === "https:" && !url.username && !url.password && !/^(?:.*\.)?(example\.(?:org|com|net)|invalid|test|localhost)$/.test(url.hostname), `Use a public HTTPS address for ${raw}.`);
}
function checkBuild(profile: Profile, build: Build) {
  check(build.system && build.requires.trim() && build.steps.length && build.steps.every(step => step.trim()), `Missing system, requirements or instructions for ${key(build)}.`);
  for (const axis of axes) {
    const id = build[axis];
    if (id !== undefined) check(/^[a-z0-9][a-z0-9-]*$/.test(id) && Object.hasOwn(profile.labels, id) && profile.labels[id].trim(), `Missing label or invalid ID for ${axis} "${id}".`);
  }
  const { target } = build;
  if (target.kind === "file" || target.kind === "store" || target.kind === "upstream") {
    check(!profile.fictional, "Fictional demos must use sample or sample-store targets.");
    checkUrl(target.url, target.kind === "file");
  } else {
    check(target.kind === "sample" || target.kind === "sample-store", "Unknown target kind.");
    check(profile.fictional, "Replace all sample targets before publishing.");
  }
  if ("filename" in target) check(target.filename.trim() && !/[\\/]/.test(target.filename), "Supply a bare filename.");
  if ("label" in target) check(target.label.trim(), "Supply a store or upstream label.");
  if (target.kind === "file" && target.sha256 !== undefined) check(/^[\da-f]{64}$/i.test(target.sha256), "Check your SHA-256 value.");
}
export function validate(profile: Profile, releases: Release[]) {
  check(profile.name.trim() && profile.purpose.trim() && profile.headline.trim(), "Supply a product name, headline and purpose.");
  check(profile.help.length || profile.support || profile.docs, "Provide help, documentation or a support contact.");
  check(profile.help.every(item => item.question.trim() && item.answer.trim()), "Fill in each help question and answer.");
  check(profile.help.filter(item => item.processorGuide).length <= 1, "Choose only one processor guide.");
  if (profile.docs) {
    check(profile.docs.label.trim(), "Add a documentation label.");
    checkUrl(profile.docs.url, true);
  }
  if (profile.support) {
    check(profile.support.label.trim(), "Add a support label.");
    if (!/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.support.url)) checkUrl(profile.support.url, true);
  }
  if (profile.logo !== undefined) checkLocal(profile.logo);
  if (typeof profile.artwork === "object") {
    checkLocal(profile.artwork.src);
    check(profile.artwork.alt.trim(), "Describe the hero image.");
  } else check(["cassette", "drive"].includes(profile.artwork), "Choose a cassette, drive or image.");
  if (profile.preview) {
    check(!profile.audioExample, "Remove audioExample when adding a product preview.");
    checkLocal(profile.preview.src);
    const { alt, headline, description } = profile.preview;
    check(alt.trim() && headline.trim() && description.trim(), "Supply the preview image description, headline and benefit.");
  }
  for (const color of Object.values(profile.colors ?? {})) check(/^#[0-9a-f]{6}$/i.test(color), "Use six-digit hex colours.");
  const example = profile.audioExample;
  if (example) check(example.clips.length && example.clips.every(c => c.start >= 0 && c.end > c.start && c.end <= example.duration && c.name.trim()), "Check clip names and times.");
  check(new Set(releases.map(r => r.version)).size === releases.length, "Duplicate version.");
  for (const release of releases) {
    const { version, date, changes } = release;
    check(/^[A-Za-z0-9][.a-zA-Z0-9-]*$/.test(version) && changes.length && changes.every(line => line.trim()), "Check version slugs and changes.");
    check(/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().startsWith(date), `Invalid date for ${version}.`);
    if (release.status === "withdrawn") {
      check(release.reason.trim() && !release.builds, `A withdrawn release needs a reason and no builds (${version}).`);
      continue;
    }
    const builds = release.builds;
    check(builds.length && new Set(builds.map(key)).size === builds.length, `Empty or duplicate build selection in ${version}.`);
    for (const build of builds) {
      checkBuild(profile, build);
      for (const axis of axes) {
        check(builds.every(b => b.system !== build.system || Boolean(b[axis]) === Boolean(build[axis])), `Specify ${axis} consistently within ${build.system} ${version}.`);
      }
    }
  }
  const current = releases.find(r => r.status === "current");
  check(current?.status === "current" && releases.filter(r => r.status === "current").length === 1, "Mark exactly one release as current.");
  return current;
}
