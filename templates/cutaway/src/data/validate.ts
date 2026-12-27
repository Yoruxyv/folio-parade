import type { LocalImage, Part, Profile, Sample, Scenario } from "./types";

const reserved = new Set(["top", "main", "guide", "transcript", "results", "source", "fragment", "fruit", "illustration", "text-title", "guide-title"]);
function checkId(id: string, used: Set<string>, context: string) {
  if (!/^[a-z][a-z0-9-]*$/.test(id) || used.has(id)) {
    throw new Error(`${context} ID "${id}" is invalid, repeated or reserved. Use a unique lowercase slug.`);
  }
  used.add(id);
}

function checkImage(image: LocalImage, context: string) {
  if (!/^[^/\\]+\.(?:jpe?g|png|webp|avif|svg)$/.test(image.file) || !image.alt.trim()) {
    throw new Error(`${context} needs a filename from src/images/ and descriptive alt text.`);
  }
}

// This is a delimiter for owners, never HTML or a search for matching words.
function parse(text: string, context: string) {
  const parts: Part[] = [];
  let offset = 0;
  const error = () => new Error(`${context} needs a complete [[id|phrase]] or a parts array for literal brackets.`);
  for (const match of text.matchAll(/\[\[([^|\[\]]+)\|([\s\S]*?)\]\]/g)) {
    const before = text.slice(offset, match.index);
    if (before.includes("[[") || before.includes("]]") || match[2].includes("[[")) throw error();
    if (before) parts.push(before);
    parts.push({ id: match[1], text: match[2] });
    offset = match.index + match[0].length;
  }
  const rest = text.slice(offset);
  if (rest.includes("[[") || rest.includes("]]")) throw error();
  if (rest) parts.push(rest);
  return parts;
}

export function validate(profile: Profile, samples: Sample[]): Scenario[] {
  if (!profile.name.trim() || !profile.headline.some(line => line.trim()) || !profile.intro.trim() || !profile.description.trim()) {
    throw new Error("Fill in name, description, headline and intro in profile.ts.");
  }
  if (profile.productUrl && !/^https?:\/\/[^/\s]+/i.test(profile.productUrl)) {
    throw new Error("Use an absolute http(s) productUrl or omit it.");
  }
  if (profile.email && !/^[^\s?#@]+@[^\s?#@]+\.[^\s?#@]+$/.test(profile.email)) {
    throw new Error("Set a valid email address or omit it.");
  }
  if (typeof profile.illustration === "object") checkImage(profile.illustration, "Profile illustration");
  const ids = new Set(reserved);
  return samples.map(sample => {
    checkId(sample.id, ids, "Sample");
    const context = `Sample "${sample.id}"`;
    if (!sample.name.trim() || !sample.sources.length || !sample.results.length) {
      throw new Error(`${context} needs a name, a source and a result. Use samples = [] for an empty site.`);
    }
    const sourceIds = new Set<string>();
    const fragments = new Set<string>();
    const sources = sample.sources.map(entry => {
      checkId(entry.id, sourceIds, context + " source");
      const source = `${context} source "${entry.id}"`;
      if ((entry.text === undefined) === (entry.parts === undefined)) {
        throw new Error(`${source} needs either text or parts. Choose one format.`);
      }
      const parts = entry.parts ?? parse(entry.text, source);
      if (!entry.label.trim() || !parts.some(part => typeof part !== "string" || part.trim())) {
        throw new Error(`${source} needs a label and readable text.`);
      }
      if (entry.image) checkImage(entry.image, source);
      for (const part of parts) {
        if (typeof part !== "string") {
          checkId(part.id, fragments, source + " fragment");
          if (!part.text.trim()) throw new Error(`${source} fragment "${part.id}" needs evidence text.`);
        }
      }
      return { ...entry, parts };
    });
    const results = new Set<string>();
    for (const result of sample.results) {
      checkId(result.id, results, context + " result");
      const label = `${context} result "${result.id}"`;
      if (![result.value, result.label, result.why].every(value => value.trim())) {
        throw new Error(`${label} needs a label, a displayed value and an explanation.`);
      }
      if (!["supported", "corrected", "ambiguous", "absent"].includes(result.status)) {
        throw new Error(`${label} needs a status of supported, corrected, ambiguous or absent.`);
      }
      if ((result.status === "absent") !== (result.refs.length === 0)) {
        throw new Error(`${label} must cite at least one fragment unless absent. For absent, use refs: [].`);
      }
      const cited = new Set<string>();
      for (const id of result.refs) {
        if (!fragments.has(id)) {
          throw new Error(`${label} refers to missing fragment "${id}". Restore the fragment or correct refs in samples.ts.`);
        }
        if (cited.has(id)) throw new Error(`${label} repeats "${id}". Give each occurrence its own fragment ID.`);
        cited.add(id);
      }
      if (result.status === "corrected" && result.refs.length < 2) {
        throw new Error(`${label} needs both the earlier and replacement fragments, in that order.`);
      }
    }
    return { ...sample, sources };
  });
}
