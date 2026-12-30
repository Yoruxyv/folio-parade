type Entry = {
  id: string;
  title: string;
  year: string;
  summary: string;
  built: string;
  cost: string;
  check: string;
  stack: string;
  url?: string;
};
type Portfolio = {
  name: string;
  role: string;
  email: string;
  intro: string;
  bio: string;
  github?: string;
  resume?: string;
  sample?: boolean;
  history?: { period: string; title: string; note: string }[];
  work: Entry[];
};

export const portfolio: Portfolio = {
  name: "Max Finch",
  role: "Accessibility test engineer",
  email: "max@example.org",
  intro: "I test what happens after you put the mouse away.",
  bio: "I came to testing through technical support. I like reports that fit in one sentence and reproduction steps that work on a bare laptop. I write browser tests and maintain a small set of keyboard exercises.",
  sample: true,
  history: [
    {
      period: "2025 to present",
      title: "Accessibility tester",
      note: "Browser coverage, keyboard regressions and component documentation.",
    },
    {
      period: "2023 to 2025",
      title: "Support technician",
      note: "Reproduced problems in editor toolbars with customers and engineers.",
    },
  ],
  work: [
    {
      id: "scope",
      title: "Shelf tabs",
      year: "2026",
      summary: "A shortcut through a long row of tabs.",
      built:
        "I made the selected tab the only stop in the group. Left and Right move inside the group. Home and End jump to its edges. Tab can always leave.",
      cost: "Automatic activation is suitable for these local notes. For slow panels I would require explicit activation.",
      check:
        "I assert one selected tab after every move, check its panel and leave in both directions. The keyboard above controls these notes.",
      stack: "TypeScript / Playwright",
    },
    {
      id: "return",
      title: "Return address",
      year: "2025",
      summary: "Give focus somewhere useful to land when a dialog closes.",
      built:
        "I recorded the opener and restored focus after close. When a delete action removed the opener, the next row became the target.",
      cost: "The final row has no successor. I use the list heading as a last resort.",
      check:
        "My fixtures cover removing the first, last and only item. I also dismiss the dialog with Escape.",
      stack: "HTML / WebDriver",
    },
    {
      id: "ink",
      title: "Ink test",
      year: "2025",
      summary: "Keep selection visible in forced colors.",
      built:
        "I replaced a background-only selected state with an inset line and a text label. The focus ring sits outside the button.",
      cost: "The border reserves two pixels in the normal layout.",
      check:
        "I compared selected and focused buttons in the same reduced palette. The states can coexist.",
      stack: "CSS / Browser automation",
    },
  ],
};
