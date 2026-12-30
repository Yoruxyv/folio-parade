export type Credit = {
  id?: string;
  date: string;
  person: string;
  role: string;
  action: string;
  evidence?: { label: string; url: string };
};

export type Moment = {
  credit: string; // The ID of one contributor record in this project.
  headline: string;
  emphasis: string;
  caption: string;
  explanation: string;
  seal: string;
  tone: "sent" | "test" | "fixed";
  next?: string;
};

export type Project = {
  id: string;
  name: string;
  item: string;
  work: string;
  year?: string;
  source?: string;
  decision: string;
  trade: string;
  owner?: string;
  credits?: Credit[];
  excerpt?: { label: string; code: string };
  story?: Moment[];
};

export type Profile = {
  name: string;
  role: string;
  introduction: string;
  about: string;
  email: string;
  fictional?: boolean;
  github?: string;
  resume?: string;
  experience?: { date: string; role: string; note: string }[];
  projects: Project[];
  featured?: string;
};

const name = "Nora Bell";
export const portfolio: Profile = {
  name,
  role: "Open-source tools engineer",
  introduction:
    "I work on command parsers and the tests that keep them predictable.",
  about:
    "I like taking a long bug report and turning it into the smallest test that still fails. I write small parsers in TypeScript, review command-line tools and pair with first-time contributors on their first issue.",
  email: "nora@example.org",
  fictional: true,
  featured: "lantern",
  projects: [
    {
      id: "lantern",
      name: "Lantern",
      item: "Quoted arguments",
      work: "Command parser and regression tests",
      year: "2026",
      decision:
        'Lantern takes a list of arguments from a settings file. Splitting at spaces broke paths like "my notes". My scanner now tracks whether a quote opened a field separately from the number of characters in that field.',
      trade:
        "This parser supports double quotes and literal spaces. Expanding shell variables would make a shared configuration behave differently on different machines.",
      owner:
        "I maintain the parser. Kit Wells reviews syntax changes and manages releases.",
      credits: [
        {
          date: "02 Apr",
          person: "Evie Hall",
          role: "Reporter",
          action:
            "Provided a command that split a folder name into two arguments.",
        },
        {
          id: "patch",
          date: "04 Apr",
          person: name,
          role: "Author",
          action:
            "Kept spaces inside quotes. My first patch skipped fields without text.",
        },
        {
          id: "test",
          date: "06 Apr",
          person: "Kit Wells",
          role: "Reviewer",
          action:
            "Wrote a test for an empty string followed by a filename. The filename shifted into the wrong position.",
        },
        {
          id: "fix",
          date: "08 Apr",
          person: name,
          role: "Contributor",
          action:
            "Tracked the start of a field even when it had no characters.",
        },
        {
          id: "release",
          date: "12 Apr",
          person: "Kit Wells",
          role: "Maintainer",
          action:
            "Checked empty, spaced and plain values against the documented syntax.",
        },
      ],
      excerpt: {
        label: "See the regression test",
        code: 'const args = parse(\'--label "" notes.txt\')\nassert.deepEqual(args, ["--label", "", "notes.txt"])',
      },
      story: [
        {
          credit: "patch",
          headline: "Code changes",
          emphasis: "hands.",
          caption: "My patch keeps paths together.",
          explanation:
            "Kit Wells reviews my changes to the Lantern command parser.",
          seal: "#318",
          tone: "sent",
          next: "Send for review",
        },
        {
          credit: "test",
          headline: "A missing",
          emphasis: "value.",
          caption: "Kit found a failing case.",
          explanation:
            "An empty label disappears. The parser takes the filename as the label instead.",
          seal: "FAIL",
          tone: "test",
          next: "Review the test",
        },
        {
          credit: "fix",
          headline: "Back with",
          emphasis: "a test.",
          caption: "I kept the empty argument.",
          explanation:
            "The opening quote starts a field even when the next character closes it.",
          seal: "FIXED",
          tone: "fixed",
          next: "Submit the fix",
        },
        {
          credit: "release",
          headline: "Three fields,",
          emphasis: "intact.",
          caption: "Kit checked the correction.",
          explanation:
            "The label stays empty and the filename keeps its place. I maintain the parser.",
          seal: "PASS",
          tone: "fixed",
        },
      ],
    },
    {
      id: "ferry",
      name: "Ferry",
      item: "Schema preview",
      work: "Regression test and review",
      year: "2025",
      decision:
        "An empty first row made the importer treat later numbers as text. I contributed a fixture with a blank line, a number and an identifier with a leading zero. The preview now flags uncertain columns before import.",
      trade:
        "A sample can miss rare values. The tool keeps the raw input and lets the user override each guess.",
      credits: [
        {
          date: "14 Sep",
          person: name,
          role: "Test author",
          action:
            "Filed the mixed-column fixture and documented the expected preview.",
        },
        {
          date: "28 Sep",
          person: "Ellis West",
          role: "Patch author",
          action: "Added a review step for uncertain columns.",
        },
        {
          date: "30 Sep",
          person: name,
          role: "Reviewer",
          action:
            "Checked that the original identifiers still exported with their leading zeros.",
        },
      ],
    },
    {
      id: "speak-easy",
      name: "Speak Easy",
      item: "Live captions",
      work: "Documentation and handover",
      year: "2024",
      decision:
        "A sample transcript looked complete even when a speaker paused. I documented the difference between a partial and a committed line, then added a pause example to the contributor guide.",
      trade:
        "The example uses a recorded sequence of events. A real connection can deliver events in another order.",
      credits: [
        {
          date: "18 Nov",
          person: name,
          role: "Documentation author",
          action:
            "Added the walkthrough and recorded a keyboard check for the partial transcript.",
        },
      ],
      owner:
        "The documentation group took over the guide in December 2024. I no longer review changes there.",
    },
  ],
  experience: [
    {
      date: "2024 to present",
      role: "Tools engineer",
      note: "I maintain a command parser, review flags and run a weekly bug triage.",
    },
    {
      date: "2023",
      role: "Open-source fellow",
      note: "I wrote reproduction cases for import failures and paired with maintainers on issue templates.",
    },
  ],
};
