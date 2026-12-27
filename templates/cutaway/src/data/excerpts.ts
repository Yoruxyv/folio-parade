import type { Fragment, Part, Passage } from "./types";

interface Citation {
  source: Passage;
  refs: string[];
  shortened: boolean;
}

const textOf = (part: Part) => typeof part === "string" ? part : part.text;

// Leave the transcript untouched. Show a small window on each distant phrase.
// Clip by code point and prefer a nearby word boundary when one is available.
function context(text: string, before: boolean) {
  const chars = Array.from(text);
  if (chars.length <= 60) return text;
  const slice = before ? chars.slice(-56).join("") : chars.slice(0, 56).join("");
  return before
    ? "…\u00a0" + slice.replace(/^\S{0,18}\s+/, "")
    : slice.replace(/\s+\S{0,18}$/, "") + "\u00a0…";
}

export function excerpts(sources: Passage[], refs: string[]): Citation[] {
  const matches = new Map<string, { source: Passage; index: number; phrase: Fragment }>();
  for (const source of sources) {
    source.parts.forEach((part, index) => {
      if (typeof part !== "string") matches.set(part.id, { source, index, phrase: part });
    });
  }

  const quotes: Citation[] = [];
  let lastIndex = -1;
  for (const id of refs) {
    // validate() has already checked every reference, including duplicate phrases.
    const { source, index, phrase } = matches.get(id)!;
    const previous = quotes.at(-1);
    if (source.parts.map(textOf).join("").length <= 220) {
      if (previous?.source === source && index > lastIndex) previous.refs.push(id);
      else quotes.push({ source, refs: [id], shortened: false });
    } else {
      const left = source.parts.slice(0, index).map(textOf).join("");
      const right = source.parts.slice(index + 1).map(textOf).join("");
      const chars = Array.from(phrase.text);
      const parts: Part[] = [context(left, true)];
      if (chars.length > 160) {
        parts.push({ id, text: chars.slice(0, 124).join("").trimEnd() }, "\u00a0…");
      } else {
        parts.push(phrase, context(right, false));
      }
      quotes.push({ source: { ...source, parts }, refs: [id], shortened: true });
    }
    lastIndex = index;
  }
  return quotes;
}
