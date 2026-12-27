// Keep IDs attached to the content, even when the order changes.
export interface LocalImage {
  file: string;
  alt: string;
}
export interface Profile {
  name: string;
  description: string;
  headline: string[];
  intro: string;
  lang?: string;
  version?: string;
  fictional?: boolean;
  illustration?: "citrus" | "rings" | "pages" | LocalImage;
  theme?: "grove" | "orchid" | "sea";
  guide?: { title: string; text: string }[];
  productUrl?: string;
  email?: string;
}
export interface Fragment {
  id: string;
  text: string;
}
export type Part = string | Fragment;
interface SourceInfo {
  id: string;
  label: string;
  lang?: string;
  image?: LocalImage;
}
export type Source = SourceInfo & (
  | { parts: Part[]; text?: never }
  | { text: string; parts?: never }
);
export interface Result {
  id: string;
  label: string;
  value: string;
  status: "supported" | "corrected" | "ambiguous" | "absent";
  refs: string[];
  why: string;
}
export interface Sample {
  id: string;
  name: string;
  sources: Source[];
  results: Result[];
}

// Both source formats become the same sequence of text and marked phrases.
export type Passage = SourceInfo & { parts: Part[] };
export type Scenario = Omit<Sample, "sources"> & { sources: Passage[] };
