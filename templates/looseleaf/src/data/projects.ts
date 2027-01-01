// Keep at least one project. Copy or remove a whole { ... } entry at a time.
export const projects: Project[] = [
  {
    meta: "Campus project · 2026",
    title: "Room for One",
    description:
      "A study-room booking tool for our student club. I wrote the reservation logic and added a database constraint after two students claimed the same slot in a test. The second request now offers the next opening.",
    stack: "TypeScript, SQLite",
    // Both links are optional. Use a full https:// or http:// address or leave "" to hide a link.
    source: "", // Public code repository
    demo: "", // Working site or app
  },
  {
    meta: "Personal tool · 2025",
    title: "Pocket Index",
    description:
      "I kept losing lecture examples between notebooks. My command-line indexer extracts headings from Markdown and builds a searchable offline page. I use it on the bus before labs.",
    stack: "Python, HTML",
    source: "",
    demo: "",
  },
  {
    meta: "Volunteer build · 2025",
    title: "Shelf Shift",
    description:
      "Our book exchange used a shared spreadsheet that was hard to navigate on a phone. I built the filter view, kept the existing CSV export and tested the keyboard order with the librarian.",
    stack: "JavaScript, CSS",
    source: "",
    demo: "",
  },
];

type Project = {
  meta: string;
  title: string;
  description: string;
  stack: string;
  source?: string;
  demo?: string;
};
