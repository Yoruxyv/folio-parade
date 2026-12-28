export interface Link { label: string; href: string }

interface Work {
  id: string;
  aliases?: string[];
  title: string;
  summary: string;
  intro?: string;
  role?: string;
  year?: string;
  notes?: string[];
  sample?: { caption: string; text: string };
  links?: Link[];
}

// An explicit decision, never a guess from a commit date.
export type Project = Work & (
  | { status: "current" }
  | {
      status: "retired";
      ended?: string;
      reason: string;
      lesson: string;
      replacement?: { id: string; kept: string };
    }
);
export interface Owner {
  name: string;
  role: string;
  email?: string;
  links?: Link[];
  about?: string;
  projects: Project[];
}
