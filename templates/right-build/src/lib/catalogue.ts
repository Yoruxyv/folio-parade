/** Use URL-safe, stable slugs for the system, cpu and package fields. */
export type Selection = {
  system: string;
  cpu?: string;
  package?: string;
};
export type Target =
  | { kind: "file"; url: string; filename: string; sha256?: string }
  | { kind: "store" | "upstream"; url: string; label: string }
  | { kind: "sample"; filename: string }
  | { kind: "sample-store"; label: string };

export type Build = Selection & {
  target: Target;
  requires: string;
  steps: string[];
  size?: string;
};
type ReleaseNotes = {
  version: string;
  date: string;
  changes: string[];
};
export type Release = ReleaseNotes & (
  | { status: "current" | "past"; builds: Build[] }
  | { status: "withdrawn"; reason: string; builds?: never }
);
/** Image paths are relative to public/. */
type Picture = { src: string; alt: string };
type Link = { label: string; url: string };
export type Profile = {
  name: string;
  headline: string;
  purpose: string;
  fictional: boolean;
  /** Optional square mark shared by navigation, footer, shell and favicon. */
  logo?: string;
  /** Both built-in shells open. A custom picture replaces the entire shell. */
  artwork: "cassette" | "drive" | Picture;
  labels: Record<string, string>;
  /** Optional high-chroma shell colour for each platform, in six-digit hex. */
  colors?: Record<string, string>;
  help: { processorGuide?: boolean; question: string; answer: string }[];
  docs?: Link;
  support?: Link;
  /** Optional product screenshot and benefit in place of the audio workflow. */
  preview?: Picture & { headline: string; description: string };
  /** Optional labelled clip-selection illustration. All times in seconds. */
  audioExample?: { source: string; duration: number; clips: { start: number; end: number; name: string }[] };
};

export const axes = ["system", "cpu", "package"] as const;
export type Axis = (typeof axes)[number];

export function key({ system, cpu, package: pack }: Selection) {
  return [system, cpu ?? "_", pack ?? "_"].join("/");
}
export function title(selection: Selection, labels: Profile["labels"]) {
  return axes.map(axis => labels[selection[axis] ?? ""]).filter(Boolean).join(" · ");
}
export function options(builds: Selection[], axis: Axis, system: string) {
  return Array.from(new Set(builds
    .filter(b => axis === "system" || b.system === system)
    .map(b => b[axis])
    .filter((id): id is string => !!id)));
}
