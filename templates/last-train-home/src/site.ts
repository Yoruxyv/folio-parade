import { existsSync } from "node:fs";
import { resolve } from "node:path";
import profile from "./profile";
import { full, sparse } from "./data/examples";
import type { Owner, Project } from "./types";

const examples: Record<string, Owner> = { "1": profile, "2": sparse, "3": full };
export const owner = examples[process.env.P4_OWNER ?? "1"] ?? profile;

const ids = new Set<string>();
for (const project of owner.projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id) || ids.has(project.id))
    throw new Error(`Use a unique lowercase project id with optional hyphens. Check "${project.id}".`);
  ids.add(project.id);
}
if (!ids.size) throw new Error("Add at least one project in src/profile.ts");
const pair = owner.interest?.related;
if (pair && (!ids.has(pair.id) || !pair.text.trim()))
  throw new Error("An interest connection needs a matching project id and a short explanation.");
export const feature = owner.projects.find(p => p.id === pair?.id) ?? owner.projects[0];
export const url = (path = "") => import.meta.env.BASE_URL.replace(/\/?$/, "/") + path;
export const projectPath = (id: string) => url(`projects/${id}/`);
export function projectImage(project: Project) {
  const pic = project.image;
  if (!pic) return;
  if (pic.file.includes("..") || pic.file.startsWith("/") || !existsSync(resolve("public", pic.file))) {
    console.warn(`Skipping missing project image ${pic.file}`);
    return;
  }
  return { src: url(pic.file), alt: pic.alt };
}
