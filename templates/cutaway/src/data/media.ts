import type { LocalImage } from "./types";

// Use the bundled URL, including the deployment subdirectory.
const files = import.meta.glob("/src/images/*.{jpeg,jpg,png,webp,avif,svg}", {
  eager: true, query: "?url", import: "default",
}) as Record<string, string>;

export function imageUrl(image?: LocalImage) {
  if (!image) return;
  const url = files["/src/images/" + image.file];
  if (!url) console.warn(`Missing src/images/${image.file}. Check the spelling and extension. Using fallback.`);
  return url;
}
