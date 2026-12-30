import type { Profile, Project } from "./data/portfolio.ts";

export function feature(profile: Profile) {
  const ids = new Set<string>();
  for (const project of profile.projects) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(project.id) || ids.has(project.id)) {
      throw Error(
        "Project IDs must be unique lowercase slugs. Check " + project.id,
      );
    }
    ids.add(project.id);
  }
  const match = profile.projects.find(
    (project) => project.id === profile.featured,
  );
  return match ?? profile.projects[0];
}

export function handoff(project?: Project) {
  if (!project?.story || project.story.length < 2) return [];
  const people = project.credits || [];
  let last = -1;
  const stages = [];
  for (const moment of project.story) {
    const index = people.findIndex((entry) => entry.id === moment.credit);
    if (
      !moment.credit ||
      index <= last ||
      people.filter((entry) => entry.id === moment.credit).length !== 1
    )
      return [];
    last = index;
    stages.push({
      ...moment,
      actor: people[index].person,
      role: people[index].role,
    });
  }
  return stages;
}

export const two = (value: number) => String(value).padStart(2, "0");
export function teeth(count: number, outer = 133, inner = 111) {
  return Array.from({ length: count * 2 }, (_, i) => {
    const angle = (Math.PI * i) / count;
    const radius = i % 2 ? inner : outer;
    return [Math.sin(angle) * radius, Math.cos(angle) * radius]
      .map((n) => n.toFixed(1))
      .join(",");
  }).join(" ");
}
