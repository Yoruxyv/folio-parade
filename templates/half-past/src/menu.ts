import { menus, type Branch, type Service } from "./data/menus";
import { existsSync } from "node:fs";
import { join } from "node:path";
function ids(rows: { id: string }[], parent: string) {
  if (
    !rows.length ||
    new Set(rows.map((x) => x.id)).size !== rows.length ||
    rows.some((x) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.id))
  )
    throw Error("Supply unique URL ids for " + parent);
}
ids(menus, "your branches");
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const keyOf = (b: Branch, s: Service) => b.id + "/" + s.id;
export const scenes = menus.flatMap((b) => {
  ids(b.services, b.title);
  if (
    !b.title.trim() ||
    !b.address.trim() ||
    !b.opening.trim() ||
    !Intl.supportedValuesOf("currency").includes(b.currency)
  )
    throw Error("Check location and currency for " + b.id);
  const prices = new Intl.NumberFormat(b.locale, {
    style: "currency",
    currency: b.currency,
  });
  return b.services.map((s) => {
    const key = keyOf(b, s);
    const day = new Date(s.reviewed + "T00:00:00Z");
    if (
      !s.hours.trim() ||
      !s.label.trim() ||
      !Number.isFinite(day.valueOf()) ||
      day.toISOString().slice(0, 10) !== s.reviewed ||
      !s.sections.length
    )
      throw Error("Check hours, review date and sections for " + key);
    if (
      [b.directions, s.destination?.url].some(
        (h) => h && new URL(h).protocol !== "https:",
      )
    )
      throw Error("Use an HTTPS link for " + key);
    for (const section of s.sections) {
      if (
        !section.title.trim() ||
        !section.dishes.length ||
        section.dishes.some(
          (d) =>
            !d.title.trim() ||
            (typeof d.price === "string"
              ? !d.price.trim()
              : !Number.isFinite(d.price) || d.price < 0),
        )
      )
        throw Error(
          "Check dishes and prices for " + key + " / " + section.title,
        );
    }
    const file = (name?: string) =>
      name && existsSync(join("public/assets", name))
        ? base + "assets/" + name
        : undefined;
    const photo =
      s.photo && file(s.photo.file) && s.photo.alt.trim()
        ? {
            ...s.photo,
            src: file(s.photo.file),
            thumbnail: file(s.photo.small),
          }
        : undefined;
    const reviewed = day.toLocaleDateString(b.locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    return { key, b, s, prices, reviewed, photo };
  });
});
export type Scene = (typeof scenes)[number];
