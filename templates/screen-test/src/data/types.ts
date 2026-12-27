import type { ImageMetadata } from "astro";

export interface Profile {
  name: string;
  role: string;
  lang: string;
  bio: string;
  logo?: ImageMetadata;
  creditLabel?: string;
  website?: { label: string; url: string };
  email?: string;
  example?: boolean;
}

export interface Step {
  id: string;
  title: string;
  action: string;
  contribution: string;
  result?: string;
  capture?: { file: ImageMetadata; alt: string; round?: boolean };
  // Optional atmosphere. Omit it to use a built-in graphic in the app's accent.
  scene?: ImageMetadata;
}

export interface Feature {
  id: string;
  title: string;
  steps: Step[];
}

export interface App {
  id: string;
  name: string;
  platform: string;
  summary: string;
  scope: string;
  features: Feature[];
  accent?: string;
  status?: "confidential" | "retired";
  store?: { label: string; url: string };
}
