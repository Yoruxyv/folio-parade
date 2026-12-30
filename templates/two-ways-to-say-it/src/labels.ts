import type { Pair, Project } from "./data/portfolio.ts";

export function readings(pair?: Pair) {
  if (!pair?.word?.trim() || !pair.readings?.[0] || !pair.readings?.[1]) return;
  const values = pair.readings.map((r) => ({
    ...r,
    label: r.label?.trim() || "Wording pending",
    key: r.key?.trim() || "Key pending",
  }));
  const complete =
    !!pair.readings.every((r) => r.label?.trim() && r.key?.trim()) &&
    values[0].key !== values[1].key;
  // Longer labels use the full width of the board and may wrap over several lines.
  const stacked = values.some(
    (r) => r.label.length > 14 || r.context.length > 22,
  );
  return {
    ...pair,
    word: pair.word.trim(),
    readings: values,
    complete,
    stacked,
  };
}
export function catalogue(work: Project[]) {
  const taken = new Set([
    "top",
    "about",
    "work",
    "contact",
    "experience",
    "shop",
    "turn",
    "message-map",
    "main",
    "stage",
    "specimen",
    "tiger",
    "mechanism",
    "painting",
    "story",
    "keys",
    "lead",
    "sample-context",
    "intro",
    "meaning",
    "rotor",
    "live",
    "open-case",
    "examples",
  ]);
  return work.map((item, i) => {
    if (!/^[a-z][a-z0-9-]*$/.test(item.id) || taken.has(item.id))
      throw new Error("Use a unique lowercase project slug for " + item.title);
    taken.add(item.id);
    return {
      ...item,
      number: String(i + 1).padStart(2, "0"),
      pair: readings(item.sign),
    };
  });
}
export function splitName(name: string) {
  const words = name.trim().split(/\s+/);
  const first = words.shift() || "Portfolio";
  return [first, words.join(" ")].filter(Boolean);
}
