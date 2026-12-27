interface Template {
  number: number;
  name: string;
  category: string;
  description: string;
  audience: string;
  title: string;
  focus: string;
  needs: string;
  example: string;
  file: string;
  mobile: string;
  related: string[];
}

// Collection-wide filters are separate from each starter's specific discipline.
export const categories = [
  { id: "developer", label: "Developer portfolios", numbers: [1, 3, 4, 12, 21, 25, 27] },
  { id: "creative", label: "Creative portfolios", numbers: [2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 18, 19, 20] },
  { id: "software", label: "Software and developer tools", numbers: [22, 24, 25, 27, 29] },
  { id: "services", label: "Freelancers and studios", numbers: [2, 6, 7, 10, 11, 14, 19, 20, 23, 26] },
  { id: "local", label: "Local businesses", numbers: [17, 19, 23] },
  { id: "research", label: "Academic and research", numbers: [1, 9, 15, 30] },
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
};

const entries = import.meta.glob<Template>("../../templates/*/template.json", {
  eager: true,
  import: "default",
});
export const catalog = Object.entries(entries)
  .map(([file, data]) => {
    const slug = file.split("/").at(-2)!;
    const groups = categories.filter(group => group.numbers.includes(data.number));
    return { ...data, slug, groups, label: labels[slug] ?? data.focus };
  })
  .sort((a, b) => a.number - b.number);
const url = import.meta.env.PUBLIC_REPOSITORY_URL?.trim().replace(/\/$/, "") || "";
export const repository = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url) ? url : "";
