import { statSync } from "node:fs";
import { resolve, sep } from "node:path";

// Optional public files. A blank or stale filename should never produce a broken image.
const root = resolve("public", "assets");
export function asset(file?: string) {
  if (!file?.trim()) return;
  const full = resolve(root, file);
  if (!full.startsWith(root + sep) || !statSync(full, { throwIfNoEntry: false })?.isFile()) return;
  return (
    import.meta.env.BASE_URL +
    "assets/" +
    full
      .slice(root.length + 1)
      .split(sep)
      .map(encodeURIComponent)
      .join("/")
  );
}
