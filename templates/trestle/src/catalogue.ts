import { pieces, type Piece, type Variant, type Photo } from "./data/pieces";
import { profile } from "./data/profile";
import { statSync } from "node:fs";
import { join } from "node:path";
const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
function validate(rows: { id: string }[], label: string) {
  if (
    !rows.length ||
    new Set(rows.map((r) => r.id)).size !== rows.length ||
    rows.some((r) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id))
  )
    throw Error("Supply unique URL ids for " + label);
}
function photo(name?: string) {
  return name &&
    /^[\w-][\w.-]*$/.test(name) &&
    statSync(join("public/assets", name), { throwIfNoEntry: false })?.isFile()
    ? base + "assets/" + name
    : undefined;
}
function resolvePhoto(pic?: Photo, general = false) {
  const src = photo(pic?.file);
  if (!pic || !src || !pic.caption.trim() || !pic.alt.trim()) return;
  return { ...pic, src, thumbnail: photo(pic.small), representative: general || pic.representative };
}
export const key = (p: Piece, v: Variant = p.variants[0], f = v.finishes[0]) =>
  [p.id, v.id, f.id].join("/");
export const url = (...args: Parameters<typeof key>) =>
  base + "pieces/" + key(...args) + "/";
export const format = (n: number) => String(Number(n.toFixed(3)));
validate(pieces, "pieces");
const selections = pieces.flatMap((piece) => {
  validate(piece.variants, piece.title);
  if (!piece.title.trim() || !piece.material.trim())
    throw Error("Supply a title and material for " + piece.id);
  const general = resolvePhoto(
    piece.image,
    piece.variants.length > 1 || piece.variants.some((size) => size.finishes.length > 1),
  );
  return piece.variants.flatMap((size) => {
    const { length, depth, height, extended, unit } = size;
    const dims = [length, depth, height, extended ?? length];
    if (
      !size.title.trim() ||
      !["mm", "cm", "in"].includes(unit) ||
      dims.some(
        (n) =>
          !Number.isFinite(n) ||
          n <= 0 ||
          n > 100000 ||
          Number(format(n)) !== n,
      ) ||
      (extended !== undefined && extended <= length)
    )
      throw Error("Invalid dimensions for " + piece.title + " / " + size.id);
    validate(size.finishes, piece.title + " / " + size.title);
    return size.finishes.map((finish) => {
      if (
        !finish.name.trim() ||
        (finish.colour && !/^#[\da-f]{6}$/i.test(finish.colour))
      )
        throw Error("Check the finish for " + finish.id);
      const spec =
        (extended
          ? "Closed " +
            length +
            " " +
            unit +
            ", extended " +
            extended +
            " " +
            unit
          : "Length " + length + " " + unit) +
        ", depth " +
        depth +
        " " +
        unit +
        ", height " +
        height +
        " " +
        unit;
      const summary = [
        piece.title,
        size.title,
        piece.material,
        finish.name,
        spec,
      ].join(" · ");
      const question =
        "Hello " +
        profile.name +
        ", could you tell me more about this piece?\n\n" +
        summary;
      const mail =
        "mailto:" +
        profile.email +
        "?subject=" +
        encodeURIComponent(
          piece.title + " / " + size.title + " / " + finish.name,
        ) +
        "&body=" +
        encodeURIComponent(question);
      const image = resolvePhoto(finish.image) ?? general;
      const openImage = image && extended
        ? resolvePhoto(finish.extendedImage)
        : undefined;
      return { piece, image, openImage, size, finish, spec, summary, mail };
    });
  });
});

// A thumbnail can be another product's full photo. Count each file once
// per view across the whole catalogue, after missing photos fall back.
const uses = new Map<string, number>();
for (const { image, openImage } of selections) {
  for (const pic of [image, openImage]) {
    if (!pic) continue;
    for (const file of new Set([pic.src, pic.thumbnail])) {
      if (file) uses.set(file, (uses.get(file) ?? 0) + 1);
    }
  }
}

function view(pic: ReturnType<typeof resolvePhoto>) {
  if (!pic) return;
  const shared = [pic.src, pic.thumbnail].some(
    (file) => file && (uses.get(file) ?? 0) > 1,
  );
  const label = shared ? "Shared image" : pic.representative ? "Representative image" : "";
  const notice = label && label + ". Check piece and size. Selected finish may differ.";
  return { ...pic, notice };
}

export const options = selections.map((selection) => ({
  ...selection,
  image: view(selection.image),
  openImage: view(selection.openImage),
}));
export type Selection = (typeof options)[number];
