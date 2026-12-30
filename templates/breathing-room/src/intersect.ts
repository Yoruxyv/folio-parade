export function toggle<T>(items: T[], id: T) {
  return items.includes(id) ? items.filter((i) => i !== id) : [...items, id];
}
export function matches<T extends { skills: string[] }>(
  projects: T[],
  selected: string[],
) {
  return projects.filter((project) =>
    selected.every((s) => project.skills.includes(s)),
  );
}
