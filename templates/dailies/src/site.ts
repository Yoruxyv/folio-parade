import { existsSync, statSync } from "node:fs";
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
export function mediaBytes(name?: string) {
  return name && asset(name) ? statSync(join("public/assets", name)).size : undefined;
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
  // Split after rounding so a cut at 1.2s doesn't print as 00:01.19.
  const ms = Math.round(seconds * 1000);
  const minutes = String(Math.floor(ms / 60000)).padStart(2, "0");
  const whole = String(Math.floor(ms / 1000) % 60).padStart(2, "0");
  const fraction = String(ms % 1000).padStart(3, "0").replace(/0+$/, "");
  return minutes + ":" + whole + (fraction ? "." + fraction : "");
}
export const count = (i: number) => String(i + 1).padStart(2, "0");
