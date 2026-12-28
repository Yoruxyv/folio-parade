export const times = ["day", "dusk", "night"] as const;
export type Light = (typeof times)[number];
export type Link = { label: string; href: `https://${string}` };
export type Project = {
  id: string;
  title: string;
  summary: string;
  body?: string[];
  image?: { file: string; alt: string; caption?: string };
  role?: string;
  stack?: string;
  links?: Link[];
};
export type Owner = {
  name: string;
  role: string;
  place?: string;
  about: string;
  email: string;
  links?: Link[];
  light?: Light;
  onSill?: ("camera" | "soda" | "radio")[];
  projects: [Project, ...Project[]];
  interest?: { lead: string; title: string; related?: { id: string; text: string } };
  notes?: { date: string; text: string }[];
};
