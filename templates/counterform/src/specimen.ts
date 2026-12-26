import { families } from "./data/families";
const ids = new Set<string>();
if (!families.length) throw Error("Supply at least one family");
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const path = (slug: string) => base + "family/" + slug + "/";
export function asset(file: string) {
  if (!/^[\w-][\w.-]*$/.test(file))
    throw Error("Use a local asset filename without folders");
  return base + "assets/" + file;
}
for (const f of families) {
  if (!/^[a-z][a-z0-9-]*$/.test(f.slug) || ids.has(f.slug))
    throw Error("Check family slug " + f.slug);
  ids.add(f.slug);
  if (
    !f.sample.trim() ||
    !f.title.trim() ||
    !f.license.trim() ||
    !f.designer.trim() ||
    !f.font.endsWith(".woff2")
  )
    throw Error("Check name, rights, sample and WOFF2 file for " + f.slug);
  const min = f.axis?.min ?? f.weight,
    max = f.axis?.max ?? f.weight;
  if (
    ![min, max, f.weight].every(Number.isFinite) ||
    min < 1 ||
    max > 1000 ||
    min > f.weight ||
    f.weight > max ||
    (f.axis && min === max)
  )
    throw Error("Check the supported weight range for " + f.slug);
}
