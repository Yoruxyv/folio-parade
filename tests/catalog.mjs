import { readFileSync, readdirSync } from "node:fs";
import { singleFile } from "../showcase/src/guide.ts";

export const catalog = readdirSync("templates", { withFileTypes: true })
  .filter((dir) => dir.isDirectory() && !dir.name.startsWith("."))
  .map(({ name: slug }) => ({
    ...JSON.parse(readFileSync("templates/" + slug + "/template.json", "utf8")), slug,
  }))
  .sort((a, b) => a.number - b.number);
export const slugs = catalog.map((item) => item.slug);
export const editable = (slug, file) => (singleFile[slug]?.directory ?? "src/data") + "/" + file;
