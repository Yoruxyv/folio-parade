export interface Owner {
  name: string;
  /** Optional break after a word. Use 0 for a single line if it fits. */
  breakAfter?: number;
  introduction: string;
  links: {label: string; href: string}[];
  email?: string;
  language?: string;
  linkBack?: {url: string; label?: string};
}
export function http(value: string) {
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password)
    throw new Error("Use an absolute HTTP or HTTPS address without credentials.");
  return url;
}
