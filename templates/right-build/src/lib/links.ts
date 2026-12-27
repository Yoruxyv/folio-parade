import { statSync } from "node:fs";

/** Resolve validated links while rendering. Remote links are never fetched. */
export function href(value: string) {
  if (/^(https:\/\/|mailto:)/i.test(value)) return value;
  if (!statSync("public/" + value, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Right Build • Missing file public/${value}. Check its path and spelling.`);
  }
  return import.meta.env.BASE_URL + value.split("/").map(encodeURIComponent).join("/");
}
