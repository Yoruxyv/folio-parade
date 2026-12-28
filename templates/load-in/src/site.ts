import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "./data/profile";
import { sets, type SetInfo } from "./data/sets";
export const root = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const page = (slug: string) => root + slug + "/";
export function headcount({ lineup, role }: SetInfo) {
  const count = lineup.length;
  const labels = role ?? { one: "person", many: "people" };
  return `${String(count).padStart(2, "0")} ${count === 1 ? labels.one : labels.many}`;
}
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
      "Provide at least one entry and unique lower-case URL slugs in sets.ts",
    );
}
checkIds(sets);
if (
  !profile.name.trim() ||
  !/^\S+@\S+\.\S+$/.test(profile.email) ||
  (profile.contactUrl && !/^https:\/\//.test(profile.contactUrl))
)
  throw Error("Check the name, email and optional HTTPS contact in profile.ts");
