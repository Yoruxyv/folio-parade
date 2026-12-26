import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "./data/profile";
import { sequences } from "./data/sequences";
export const root = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const page = (slug: string) => root + slug + "/";
export function asset(name?: string) {
  return name &&
    /^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(name) &&
    existsSync(join("public/assets", name))
    ? root + "assets/" + name
    : undefined;
}
export function contact(subject: string, body = "") {
  return (
    profile.contactUrl ||
    "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent(subject) +
      (body ? "&body=" + encodeURIComponent(body) : "")
  );
}
export function checkIds(rows: { slug: string }[]) {
  if (
    !rows.length ||
    new Set(rows.map((x) => x.slug)).size !== rows.length ||
    rows.some((x) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug))
  )
    throw Error(
      "Provide at least one entry and unique lower-case URL slugs in sequences.ts",
    );
}
checkIds(sequences);
if (
  !profile.name.trim() ||
  !/^\S+@\S+\.\S+$/.test(profile.email) ||
  (profile.contactUrl && !/^https:\/\//.test(profile.contactUrl))
)
  throw Error("Check the name, email and optional HTTPS contact in profile.ts");

for (const book of sequences) {
  checkIds(book.pages);
  for (const p of book.pages)
    if (
      !Number.isInteger(p.width) ||
      !Number.isInteger(p.height) ||
      p.width <= 0 ||
      p.height <= 0
    )
      throw Error("Provide page dimensions");
}
export function pairs(book: (typeof sequences)[number]) {
  let group = 0,
    waiting = false;
  return book.pages.map((paper, i) => {
    if (paper.spread || (i === 0 && book.openingSingle)) {
      waiting = false;
      return ++group;
    }
    if (!waiting) group++;
    waiting = !waiting;
    return group;
  });
}
