export type Project = {
  id: string;
  name: string;
  skills: string[];
  intro: string;
  contribution: string;
  decision: string;
  check: string;
  tools: string;
  source?: string;
  study?: "curve" | "ink" | "cards" | "none";
  image?: { path: string; alt: string };
};
export type Portfolio = {
  name: string;
  role: string;
  intro: string;
  about: string;
  email: string;
  github?: string;
  resume?: string;
  skills: string[];
  projects: Project[];
  experience?: {
    role: string;
    place: string;
    period: string;
    description: string;
  }[];
  sample?: boolean;
};

export const portfolio: Portfolio = {
  name: "Ivy Reed",
  role: "Creative engineer / Teacher",
  intro: "I make tools for learning to code.",
  about:
    "I teach with things you can take apart. I write the rendering code, draw the diagrams and sit in on classes to see where people get stuck.",
  email: "ivy@example.com",
  sample: true,
  skills: ["Build", "Draw", "Teach"],
  projects: [
    {
      id: "curve-school",
      study: "curve",
      name: "Curve School",
      skills: ["Build", "Teach"],
      intro: "An easing editor for the classroom.",
      contribution:
        "I built the editor and taught a lesson with it. Each student can change one handle, then explain why the same trip feels heavier on the way back.",
      decision:
        "The horizontal axis is time. I solve for time before reading the vertical position. Sampling the curve at equal parameter steps gave the wrong speed whenever a handle moved sideways.",
      check:
        "I compared the editor with a browser animation at five fixed times. A linear curve provides a useful control. To keep the lesson small, the editor supports one segment at a time.",
      tools: "TypeScript, SVG, Web Animations",
    },
    {
      id: "chalk",
      study: "ink",
      name: "Chalk",
      skills: ["Build", "Draw"],
      intro: "A pencil brush made from pressure samples.",
      contribution:
        "I drew a set of reference strokes and implemented a ribbon renderer that widens with pen pressure. The same stroke has to survive a change in zoom.",
      decision:
        "I store the center line and its pressure samples instead of saving a bitmap. That leaves every stroke editable. It also makes replay expensive, so I cache finished lines until the zoom level changes.",
      check:
        "I replayed circles, corners and a pause with the pen down. Touch devices without pressure support use a constant width.",
      tools: "Pointer Events, Canvas, TypeScript",
    },
    {
      id: "field-cards",
      study: "cards",
      name: "Field Cards",
      skills: ["Draw", "Teach"],
      intro: "Illustrated debugging prompts for CSS.",
      contribution:
        "I drew the diagrams and ran the workshop. Students predict where an element will land, then move one rule at a time to test the prediction.",
      decision:
        "Each spread pairs one printed prompt with a minimal HTML file. The example has no framework, so students can remove a rule without breaking an unrelated exercise.",
      check:
        "Every prompt has a keyboard route and a text description. Print cannot show a live focus change, so the page also illustrates both states.",
      tools: "CSS, HTML, illustration",
    },
  ],
  experience: [
    {
      role: "Creative engineer",
      place: "Linebreak",
      period: "2024 to present",
      description:
        "I build drawing tools and write examples for the people who teach with them.",
    },
    {
      role: "Teaching fellow",
      place: "Open Studio",
      period: "2023 to 2024",
      description:
        "I paired with instructors to turn layout bugs into short programming exercises.",
    },
  ],
};
