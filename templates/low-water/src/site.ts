import profile from "./profile";
import { cli, experiment, single } from "./examples";
import type { Link, Project } from "./types";

export const owner = process.env.P4_OWNER === "2" ? cli :
  process.env.P4_OWNER === "3" ? experiment :
  process.env.P4_OWNER === "single" ? single : profile;
export const home = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const indexTitle = owner.projects.some(p => p.status === "retired") ? "Projects & archive" : "Projects";
export const work = (id: string) => home + "work/" + id + "/";
export const projectIds = (p: Project) => [p.id, ...p.aliases ?? []];
export const successor = (p: Project) => {
  if (p.status !== "retired") return;
  const id = p.replacement?.id;
  return owner.projects.find(q => q.id === id);
};
export const earlier = (p: Project) =>
  owner.projects.find(q => q.status === "retired" && q.replacement?.id === p.id);
export const date = (p: Project) =>
  p.status === "retired" ? "Retired" + (p.ended ? " " + p.ended : "") : "Current";

function validate(links?: Link[]) {
  for (const link of links ?? []) {
    if (!/^https?:\/\//i.test(link.href) || !URL.canParse(link.href)) throw Error("Invalid link " + link.href);
  }
}
if (!owner.projects.length) throw Error("Add at least one project to src/profile.ts");
validate(owner.links);
const used = new Set<string>();
for (const p of owner.projects) {
  validate(p.links);
  for (const id of projectIds(p)) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || used.has(id)) throw Error("Invalid or repeated project ID " + id);
    used.add(id);
  }
  if (p.status === "retired" && p.replacement) {
    const next = successor(p);
    if (next?.status !== "current") throw Error(p.id + " must name a current project as its replacement");
  }
}
