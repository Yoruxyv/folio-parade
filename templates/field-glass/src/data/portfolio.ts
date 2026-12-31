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
  // Optional engraved illustration for the index. Otherwise a printer’s ornament.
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
  bio: "I learned to catalogue objects in a university print room. My favorite bug reports still arrive as two scans of the same thing, each with a different label.",
  // Remove this flag after replacing the fictional profile to allow indexing.
  sample: true,
  history: [
    { period: "2022 to present", title: "Collections engineer" },
    { period: "2019 to 2022", title: "Digitization assistant" },
  ],
  // Optional front plate for the first entry. Measure x and y as
  // percentages from the top left of the entire, uncropped image.
  specimen: {
    image: "specimen.webp",
    title: "Blue morpho",
    closing: { x: 23, y: 45, bleed: true },
    caption: "An illustrated wing study",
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
        "A curator marks a wing on a monitor. A reader opens the record on a phone. Both need to find the same glint of light.",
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
        "A print can have a date of creation and another date of acquisition. Only one of them may be legible.",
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
        "How much of the collection can travel to a library computer without taking the private catalogue along?",
      built:
        "I built a static export that accepts only public fields. Small images travel beside a text description. To check the boundary, I put a private note in a test record and search the complete export for it.",
      stack: "Node, Sharp",
    },
    {
      id: "line",
      motif: "transcript",
      title: "Transcription lines",
      year: "2023",
      summary: "The last word of a handwritten caption curves around a stamp.",
      built:
        "I separated the transcriber’s line breaks from the browser’s wrapping. Both the transcript and the highlighted lines come from one ordered record. A transcriber can still change the order when the handwriting takes an unexpected turn.",
      stack: "HTML, CSS",
    },
  ],
};
