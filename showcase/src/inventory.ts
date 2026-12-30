export interface Template {
  number: number;
  name: string;
  category: string;
  description: string;
  audience: string;
  title: string;
  focus: string;
  needs: string;
  example: string;
  file: string;
  mobile: string;
  related: string[];
}

// Every public starter directory is one registration. Validate before filtering.
export function registered<T extends Template & { slug: string }>(entries: readonly T[]): T[] {
  const sorted = [...entries].sort((a, b) => a.number - b.number);
  const slugs = new Set<string>();
  const names = new Set<string>();
  const required = ["name", "category", "description", "focus", "title", "audience",
    "needs", "example", "file", "mobile"] as const;
  for (const [index, item] of sorted.entries()) {
    const { slug } = item;
    if (!slug || !/^[a-z0-9-]+$/.test(slug) || slugs.has(slug) || item.number !== index + 1)
      throw new Error("Invalid starter slug or sequence at " + slug);
    for (const field of required) {
      if (typeof item[field] !== "string" || !item[field].trim())
        throw new Error("Missing " + field + " in " + slug);
    }
    const name = item.name.trim().toLowerCase();
    if (names.has(name)) throw new Error("Duplicate starter name " + item.name);
    slugs.add(slug);
    names.add(name);
  }
  for (const { slug, related } of sorted) {
    if (!Array.isArray(related) || new Set(related).size !== related.length ||
        related.some(other => other === slug || !slugs.has(other)))
      throw new Error("Invalid related starters in " + slug);
  }
  return sorted;
}
