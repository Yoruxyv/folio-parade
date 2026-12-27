export type Profile = {
  name: string;
  description: string;
  email?: string;
  lang?: string;
  demo?: boolean;
  palette?: "marine" | "forest" | "slate";
  motif?: "signal" | "grid" | "none";
};

export type Task = {
  title: string;
  instruction: string;
  expect: string;
  fallback: string;
  optional?: boolean;
  link?: { label: string; url: string };
};

export type Path = {
  id: string;
  name: string;
  icon?: "recorder" | "phone" | "locked" | "laptop" | "bag" | "case" | "other";
  route: string;
  alternative: string;
  exempt?: string;
  blocked?: boolean;
  tasks: string[];
};

export type Workshop = {
  id: string;
  title: string;
  date: string;
  hours: string;
  venue: string;
  summary: string;
  help: string;
  host: string;
  checked?: string;
  paths: Path[];
  checks: Record<string,Task>;
};
