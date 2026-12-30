export type Entry = {
  id: string;
  name: string;
  year?: number;
  topic?: string;
  title: string;
  context: string;
  decision: string;
  trade: string;
  proof: string;
  source?: string;
};
export type Portfolio = {
  name: string;
  role: string;
  intro: string;
  headline: string;
  subject: string;
  about: string;
  email: string;
  github?: string;
  resume?: string;
  sample?: boolean;
  entries: Entry[];
  experience?: { role: string; period: string; detail: string }[];
};
export const portfolio: Portfolio = {
  name: "Clara West",
  role: "Software architect",
  headline: "Five years of",
  subject: "builds.",
  intro:
    "I design publishing tools. Compare two decisions and see why I kept an older approach in the field.",
  about:
    "I started in a print room. Watching a press wait for a single corrected page is what made me care about the boundaries between software components.",
  email: "clara@example.com",
  sample: true,
  experience: [
    {
      role: "Software architect",
      period: "2024 to present",
      detail:
        "Publication compilers, editorial tooling and build reproducibility.",
    },
    {
      role: "Developer",
      period: "2021 to 2024",
      detail: "Web readers and the print export pipeline.",
    },
  ],
  entries: [
    {
      id: "slope",
      name: "Slope Press",
      title: "Ship one bundle.",
      context:
        "The editor and reader shared a small set of views. One command produced both.",
      decision:
        "I put content and layout in the same application. A single test build caught mistakes before handoff.",
      trade: "A spelling change rebuilt the entire reader.",
      proof:
        "I changed one caption and compared output hashes. Unrelated views changed too.",
      year: 2021,
      topic: "Build architecture",
    },
    {
      id: "mast",
      name: "Mast",
      title: "Isolate the copy.",
      context: "Editors wanted to check a paragraph without compiling scripts.",
      decision:
        "I moved the text into versioned documents and validated links during the build.",
      trade: "Changing the document format now needs a migration.",
      proof:
        "A deleted chapter broke an internal link. The validator found the referring paragraph.",
      year: 2022,
      topic: "Build architecture",
    },
    {
      id: "weather",
      name: "Weather Desk",
      title: "Cache the tools.",
      context: "Image crops dominated builds of a seasonal issue.",
      decision:
        "I keyed each crop by source, transform settings and encoder version.",
      trade: "The index needs a cleanup step.",
      proof:
        "I changed only the crop width. The redraw appeared in exactly one output group.",
      year: 2023,
      topic: "Build architecture",
    },
    {
      id: "beacon",
      name: "Beacon Kit",
      title: "Keep it together.",
      context:
        "The emergency print kit runs on a borrowed laptop without a development environment.",
      decision:
        "I kept a single self-contained build for that edition. Every chapter and typeface travels with it.",
      trade:
        "The package is larger. Independent updates would make the kit harder to verify.",
      proof:
        "A rehearsal from a blank user account exposed a missing font. I included the font and its license.",
      year: 2024,
      topic: "Build architecture",
    },
    {
      id: "ledge",
      name: "Ledge",
      title: "Declare the edges.",
      context:
        "The glossary fed both the web reader and the print index. A cached page kept an old definition.",
      decision:
        "I recorded each definition a page reads, including dependencies from the page layout.",
      trade: "Indirect reads must go through a tracked function.",
      proof:
        "I edited one term and checked both editions against a clean rebuild.",
      year: 2025,
      topic: "Build architecture",
    },
    {
      id: "bridge",
      name: "Cloud Line",
      title: "Build by dependency.",
      context:
        "A single publication now has several formats and independent editors.",
      decision:
        "I use a dependency graph to rebuild affected sections. A scheduled clean build checks the results.",
      trade:
        "Tracing every dependency adds complexity. I still use a single build for the field kit.",
      proof:
        "I compare normalized output after a clean and an incremental build. Time-dependent embeds need separate review.",
      year: 2026,
      topic: "Build architecture",
    },
  ],
};
