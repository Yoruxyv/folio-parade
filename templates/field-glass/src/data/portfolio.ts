type Entry = {
  id: string;
  title: string;
  year?: string;
  summary: string;
  built?: string;
  cost?: string;
  check?: string;
  stack?: string;
  url?: string;
  // Optional engraved illustration for a catalogue entry. Otherwise a printer’s ornament.
  motif?: "viewer" | "label" | "proof" | "transcript";
};

export type Portfolio = {
  name: string;
  role: string;
  email: string;
  intro: string;
  bio?: string;
  github?: string;
  resume?: string;
  sample?: boolean;
  history?: { period: string; title: string; note?: string }[];
  work: Entry[];
  specimen?: {
    image: string;
    alt: string;
    title?: string;
    caption?: string;
    linkText?: string;
    credit?: {
      text: string;
      url: string;
      license?: { name: string; url: string };
    };
    // The final plate usually frames the first point. Override its centre
    // with a pair of percentages. Use bleed only with a transparent cutout.
    closing?: { x: number; y: number; bleed?: boolean };
    points?: { title: string; x: number; y: number; note: string }[];
  };
};

export const portfolio: Portfolio = {
  name: "Ada Mercer",
  role: "Digital collections engineer",
  email: "ada@example.org",
  intro: "I build tools for looking closely at museum records.",
  bio: "I learned to catalogue objects in a university print room. Today I build image viewers and import tools. My favorite bug reports arrive as two scans of the same thing, each with a different label.",
  // Remove this flag after replacing the fictional profile to allow indexing.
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
  // Optional front plate for the first entry. Measure x and y as
  // percentages from the top left of the entire, uncropped image.
  specimen: {
    image: "specimen.webp",
    title: "Blue morpho",
    closing: { x: 23, y: 45, bleed: true },
    linkText: "How I built the viewer",
    alt: "A blue butterfly with pale ivory spots at the tips of its outstretched wings and copper rings near the lower edges.",
    points: [
      {
        title: "Copper ring",
        x: 86.23,
        y: 73.05,
        note: "A white glint in a dark centre. Below it sits a smaller ring, pale as straw.",
      },
      {
        title: "Forked vein",
        x: 30.8,
        y: 29.2,
        note: "At the fork, the blue shifts from deep cobalt to a band of turquoise.",
      },
      {
        title: "Ivory flecks",
        x: 93.95,
        y: 8.2,
        note: "The smooth ovals on the wingtip break into tiny, slanting strokes.",
      },
    ],
  },
  work: [
    {
      id: "loupe",
      motif: "viewer",
      title: "The study viewer",
      year: "2026",
      summary:
        "Keep a curator’s annotations attached to the right detail, even on a phone.",
      built:
        "I save each observation as a percentage across and down the whole illustration. A fixed offset in pixels would slide the sight off the fork in the vein as soon as the page narrowed.",
      check:
        "Try the ivory flecks. The rim stops at the edge of the plate, but the image inside keeps moving until the mark reaches the centre of the lens.",
      cost: "A new crop changes those coordinates. I ask the curator to review the marks again before a replacement goes live.",
      stack: "TypeScript, CSS",
    },
    {
      id: "ledger",
      motif: "label",
      title: "Two dates on one label",
      year: "2025",
      summary:
        "A print can have a date of creation and another date of acquisition.",
      built:
        "I kept the inscription exactly as written and gave the two events separate fields for sorting. When the only certain year belongs to the acquisition, the creation date stays blank.",
      cost: "A range sorts by its earliest year. Readers see the full wording on the label.",
      stack: "Python, PostgreSQL",
    },
    {
      id: "contact",
      motif: "proof",
      title: "Contact sheets",
      year: "2024",
      summary:
        "Let readers compare editions without exposing a private catalogue.",
      built:
        "I built a static export that accepts only public fields. Small images are produced beside a text description.",
      cost: "An edit needs a new export. In exchange, the viewer can run on a library computer without network access.",
      check:
        "I plant a private note in a test record and search the complete export for the marker.",
      stack: "Node, Sharp",
    },
    {
      id: "line",
      motif: "transcript",
      title: "Transcription lines",
      year: "2023",
      summary: "Keep the order of a handwritten caption in plain text.",
      built:
        "I separated line breaks from visual wrapping. The transcript and the highlighted line are generated from one ordered record.",
      cost: "Some inscriptions curve around a stamp. I leave the ordering editable.",
      check:
        "I compare the plain export to the marked lines after changing text size.",
      stack: "HTML, CSS",
    },
  ],
};
