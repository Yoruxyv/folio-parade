import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "./data/profile";
import { reels } from "./data/reels";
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
      "Provide at least one entry and unique lower-case URL slugs in reels.ts",
    );
}
checkIds(reels);
if (
  !profile.name.trim() ||
  !/^\S+@\S+\.\S+$/.test(profile.email) ||
  (profile.contactUrl && !/^https:\/\//.test(profile.contactUrl))
)
  throw Error("Check the name, email and optional HTTPS contact in profile.ts");

for (const reel of reels) {
  checkIds(reel.shots);
  let end = 0;
  for (const shot of reel.shots) {
    if (!shot.range) continue;
    const [from, to] = shot.range;
    if (
      !Number.isFinite(from) ||
      !Number.isFinite(to) ||
      from < end ||
      to <= from
    )
      throw Error("Check shot order and times in " + reel.slug);
    end = to;
  }
}
export function time(seconds: number) {
  return (
    String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0") +
    (seconds % 1 ? String(seconds % 1).slice(1, 4) : "")
  );
}
export const count = (i: number) => String(i + 1).padStart(2, "0");
