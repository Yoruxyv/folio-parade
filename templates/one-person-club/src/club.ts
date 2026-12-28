export type Fold = "coral" | "ink" | "gold" | "leaf";
export type Kit = "drawing" | "orbit" | "sound" | "botany" | "letters";
export type Weave = "check" | "star" | "stripe" | "flower" | "plain";
export type Light = "morning" | "evening" | "sunset" | "rain";
export type Club = {
  id: string;
  name: string;
  props: Kit;
  cloth: Weave;
  fabric: `#${string}`;
  light: Light;
};
export type Work = {
  id: string;
  title: string;
  detail: string;
  role: string;
  notes: [string, string] | [string];
  story: string;
  tools?: string[];
  /** Image under public/assets. Omit to show a typeset specimen. */
  image?: { file: string; alt: string };
  sample?: string;
  links?: Link[];
};
export type Link = { label: string; href: string };
export type Owner = {
  lang?: string;
  name: string;
  role: string;
  room: string;
  email: string;
  fold: Fold;
  bio?: string;
  portrait?: { file: string; alt: string };
  experience?: string[];
  links?: Link[];
  clubs: [Club, Club] | [Club];
  works: [Work, ...Work[]];
};

export function validate(owner: Owner) {
  const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const used = new Set<string>(["work", "about", "top", "exhibition"]);
  if (!owner.works.length || !owner.clubs.length) throw Error("One work and one club are required.");
  if (!/^[^@\s?&#:]+@[^@\s?&#:]+\.[^@\s?&#:]+$/.test(owner.email)) throw Error("Check your email address.");
  for (const item of [...owner.clubs, ...owner.works]) {
    if (!slug.test(item.id) || used.has(item.id) || item.id.startsWith("case-")) {
      throw Error("Give each club and project a unique lowercase URL name. Check " + item.id);
    }
    used.add(item.id);
  }
  for (const work of owner.works) {
    if (!work.notes.length || work.notes.length > owner.clubs.length)
      throw Error("Check the notes on " + work.id);
  }
  for (const club of owner.clubs) {
    if (!/^#[0-9a-f]{6}$/i.test(club.fabric)) throw Error("Use a six-digit cloth color for " + club.id);
  }
  for (const image of [owner.portrait, ...owner.works.map((work) => work.image)]) {
    if (!image) continue;
    if (!/^[\p{L}\p{N}_. -]+\.(png|jpe?g|svg|gif|webp|avif)$/iu.test(image.file)) {
      throw Error("Use an image filename directly inside public/assets. Check " + image.file);
    }
    if (!image.alt.trim()) throw Error("Describe the image in " + image.file);
  }
  for (const link of [...(owner.links ?? []), ...owner.works.flatMap((work) => work.links ?? [])]) {
    const dest = link.href.trim();
    if (/^[.#]/.test(dest) && /^(?:#|\.\/)[a-z0-9_./#-]+$/i.test(dest)) continue;
    if (!URL.canParse(dest) || !["http:", "https:", "mailto:"].includes(new URL(dest).protocol)) {
      throw Error("Use an absolute web or mail address, a fragment link, or ./page/. Check " + link.label);
    }
  }
}
