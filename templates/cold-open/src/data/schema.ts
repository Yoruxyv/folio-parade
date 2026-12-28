export type Link = { label: string; url: string };

export interface Project {
  id: string;
  title: string;
  contribution: string;
  role?: string;
  year?: string;
  stack?: string[];
  problem?: string;
  notes?: string;
  image?: { file: string; alt: string };
  output?: string;
  source?: string;
  github?: string;
  demo?: string;
  links?: Link[];
  // Optional built-in examples. Ordinary projects just need the fields above.
  example?: 'ink' | 'rail' | 'shows' | 'contrast';
}

export interface Owner {
  name: string;
  role: string;
  email: string;
  bio?: string;
  lang?: string;
  links?: Link[];
  github?: string;
  experience?: { when: string; work: string }[];
  ink?: 'vermilion' | 'blue' | 'amber';
  projects: Project[];
}
