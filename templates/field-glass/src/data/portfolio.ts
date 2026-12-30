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
  specimen?: {
    image: string;
    alt: string;
    points: { title: string; x: number; y: number; note: string }[];
  };
};

export const portfolio: Portfolio = {
  name: "Ada Mercer",
  role: "Digital collections engineer",
  email: "ada@example.org",
  intro: "I build tools for looking closely at museum records.",
  bio: "I learned to catalogue objects in a university print room. Today I build image viewers and import tools. My favorite bug reports arrive as two scans of the same thing, each with a different label.",
  sample: true,
  history: [
    {
      period: "2022 to present",
      title: "Collections engineer",
      note: "Viewer architecture, image coordinates and catalogue migrations.",
    },
    {
      period: "2019 to 2022",
      title: "Digitization assistant",
      note: "Photographed study material and prepared contact sheets.",
    },
  ],
  specimen: {
    image: "specimen.webp",
    alt: "An illustrated blue butterfly with ivory spots, copper rings and dark veins.",
    points: [
      {
        title: "Paired marks",
        x: 8,
        y: 10,
        note: "The spots sit near a corner. I keep the lens inside the frame while its sight stays on the original point.",
      },
      {
        title: "Wing veins",
        x: 67,
        y: 32,
        note: "The lines meet in a narrow band. I store the point as a fraction of the uncropped image, so a smaller display finds the same crossing.",
      },
      {
        title: "Copper ring",
        x: 86,
        y: 73,
        note: "A label can cover a tiny detail. I keep the text outside the glass and give the point a keyboard stop.",
      },
    ],
  },
  work: [
    {
      id: "loupe",
      title: "The study viewer",
      year: "2026",
      summary:
        "Keep a curator’s annotations attached to the right detail, even on a phone.",
      built:
        "I stored each point as two percentages of the original plate. A separate magnified view maps the same coordinates to the sight. Drag the lens above or use the numbered observations.",
      cost: "An image replacement with a different crop needs new coordinates. A source change should trigger a curator review.",
      check:
        "I check points close to each edge, resize the page, then follow each point using the keyboard. The illustration is a demonstration plate.",
      stack: "TypeScript / SVG",
    },
    {
      id: "ledger",
      title: "Two dates on one label",
      year: "2025",
      summary:
        "A print can have a date of creation and another date of acquisition.",
      built:
        "I preserved the exact inscription in one field and added separate sortable intervals for the two events.",
      cost: "Sorting an interval by its earliest year is imprecise. The reader always sees the supplied wording.",
      check:
        "I reviewed a fixture where the later acquisition date was the only certain year. The creation field stayed blank.",
      stack: "Python / PostgreSQL",
    },
    {
      id: "contact",
      title: "Contact sheets",
      year: "2024",
      summary:
        "Let readers compare editions without exposing a private catalogue.",
      built:
        "I built a static export that accepts only public fields. Small images are produced beside a text description.",
      cost: "An edit needs a new export. In exchange, the viewer can run on a library computer without network access.",
      check:
        "I plant a private note in a test record and search the complete export for the marker.",
      stack: "Node / Sharp",
    },
    {
      id: "line",
      title: "Transcription lines",
      year: "2023",
      summary: "Keep the order of a handwritten caption in plain text.",
      built:
        "I separated line breaks from visual wrapping. The transcript and the highlighted line are generated from one ordered record.",
      cost: "Some inscriptions curve around a stamp. I leave the ordering editable.",
      check:
        "I compare the plain export to the marked lines after changing text size.",
      stack: "HTML / CSS",
    },
  ],
};
