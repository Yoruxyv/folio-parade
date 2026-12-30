import { alternatives, styles } from "./discovery";

import { registered, type Template } from "./inventory";

// Collection-wide filters are separate from each starter's specific discipline.
export const categories = [
  { id: "developer", label: "Developer portfolios", numbers: [1, 3, 4, 12, 21, 25, 27, 31, 32, 33, 34, 35, 39, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50] },
  { id: "creative", label: "Creative portfolios", numbers: [2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 18, 19, 20, 32, 35, 40, 41, 43, 45, 50] },
  { id: "software", label: "Software and developer tools", numbers: [22, 24, 25, 27, 29, 35, 39, 42, 43, 44, 47, 48, 49] },
  { id: "games", label: "Games and game design", numbers: [12, 13, 36] },
  { id: "personal", label: "Personal websites", numbers: [1, 8, 25, 33, 37, 38, 40] },
  { id: "publishing", label: "Writing and publishing", numbers: [8, 9, 18, 25, 37] },
  { id: "services", label: "Freelancers and studios", numbers: [2, 6, 7, 10, 11, 14, 19, 20, 23, 26, 36] },
  { id: "local", label: "Local businesses", numbers: [17, 19, 23] },
  { id: "research", label: "Academic and research", numbers: [1, 9, 15, 30, 50] },
  { id: "events", label: "Events and communities", numbers: [20, 28, 30] },
];

// Short labels keep the chooser compact. The guide retains the starter's full focus.
const labels: Record<string, string> = {
  upstream: "Contributions",
  "right-build": "Release picker",
  callout: "Service areas",
  "first-run": "CLI examples",
  sidecar: "Technical journal",
  "in-scope": "Service scope",
  "screen-test": "App walkthroughs",
  aftertalk: "Meetup archive",
  cutaway: "Source evidence",
  "bench-check": "Workshop prep",
  "cold-open": "Project credits",
  "pocket-borough": "Project street",
  "last-train-home": "Work + interests",
  "parting-line": "Your contribution",
  "copy-night": "Release flyers",
  "press-start-here": "Game launch",
  "double-bill": "Media pairings",
  "visiting-hours": "Personal links",
  "low-water": "Version history",
  "one-person-club": "Project + hobby",
  "murmur": "Project flights",
  "hand-to-hand": "Patch review",
  "two-ways-to-say-it": "Interface words",
  "photo-finish": "Timing traces",
  "breathing-room": "Skill overlap",
  "fold-distance": "Decision history",
  "penumbra": "Incident evidence",
  "thread-count": "Event order",
  "key-travel": "Keyboard cases",
  "field-glass": "Image annotations",
};

// Gallery summaries distinguish essential content from optional demo fields.
const requirements: Partial<Record<string, string>> = {
  looseleaf: "One project, your role and contact details. Skills and campus entries are optional.",
  "jam-parade": "A title, medium, category and brief. Add an image and alt text when cleared.",
  "witness-mark": "One part, test question, method, observation and uncertainty. Next steps are optional.",
  sidecar: "A byline and one dated Markdown note or publication summary. Projects are optional.",
};

const entries = import.meta.glob<Template>("../../templates/*/template.json", {
  eager: true,
  import: "default",
});
export const catalog = registered(Object.entries(entries)
  .map(([file, data]) => {
    const slug = file.split("/").at(-2)!;
    const groups = categories.filter(group => group.numbers.includes(data.number));
    return {
      ...data, slug, groups, needs: requirements[slug] ?? data.needs, label: labels[slug] ?? data.focus,
      style: styles[slug], related: alternatives(slug, data.related),
    };
  }));
const url = import.meta.env.PUBLIC_REPOSITORY_URL?.trim().replace(/\/$/, "") || "";
export const repository = import.meta.env.PUBLIC_SOURCE_LINKS !== "false" &&
  /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url) ? url : "";
