export type Link = { title: string; href: string };
export type ImageFile = { file: string; alt: string; large?: string };
export interface Project {
  /** Stable fragment. Use lowercase letters, digits and hyphens. */
  id: string;
  title: string;
  shortTitle?: string;
  intro: string;
  /** The person's part, ideally a short noun and one concrete rule. */
  component: string;
  rule: string;
  input: { from: string; sample: string };
  output: { to: string; sample: string };
  constraint: string;
  /** A literal log line is enough. Never include credentials or customer data. */
  evidence: string;
  year?: string;
  stack?: string;
  source?: string;
  screenshot?: ImageFile;
  links?: Link[];
  plate?: string;
}
export interface Owner {
  name: string;
  role: string;
  email: string;
  bio: string;
  /** Six-digit CSS hex color for the sheet behind the connector. */
  plate: string;
  lang?: string;
  portrait?: ImageFile;
  links?: Link[];
  experience?: { dates: string; position: string }[];
  projects: Project[];
}
