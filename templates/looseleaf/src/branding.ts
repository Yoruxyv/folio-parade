export function notebookMark(profile: { name: string; initials?: string; showStar?: boolean }) {
  // Take a complete first letter, including any combining marks.
  const letters = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  const initials = profile.initials?.trim() || profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((part) => letters.segment(part).containing(0)?.segment)
    .join("");
  return { initials, showStar: profile.showStar ?? true };
}
