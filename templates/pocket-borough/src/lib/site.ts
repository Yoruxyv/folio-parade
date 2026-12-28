import { profile, type Portfolio } from "../profile.ts";
import { sparse, dense } from "../examples.ts";

const count = Number(process.env.P4_COUNT || 0);
export const owner: Portfolio = count
  ? { ...dense, projects: dense.projects.slice(0, count) }
  : process.env.P4_OWNER === "2" ? sparse : process.env.P4_OWNER === "3" ? dense : profile;

if (!owner.projects.length) throw new Error("Enter at least one project in src/profile.ts.");
const slugs = new Set<string>();
for (const project of owner.projects) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.id) || slugs.has(project.id)) {
    throw new Error("Use a unique lowercase project slug. Check “" + project.id + "” in your portfolio.");
  }
  slugs.add(project.id);
}

export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const workURL = (id: string) => base + "work/" + id + "/";
export const homeURL = (id: string) => base + "#shop-" + id;
