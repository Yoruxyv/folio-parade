type Link = { label: string; url: string };
export type Project = {
  id: string;
  title: string;
  intro: string;
  year: string;
  role: string;
  stack: string;
  route?: string[];
  problem: string;
  decision: string;
  tradeoff: string;
  status: string;
  links?: Link[];
};
type Portfolio = {
  name: string;
  role: string;
  intro: string;
  about: string;
  email: string;
  resume?: string;
  links?: Link[];
  work: Project[];
  experience?: { dates: string; role: string; detail: string }[];
  scene?: { seed?: number; density?: "standard" | "light" };
};

// All names, roles and project notes here are fictional. Use stable lowercase IDs.
export const portfolio: Portfolio = {
  name: "Rowan Ellis",
  role: "Creative developer",
  intro: "I build quiet tools for artists and field researchers.",
  about:
    "I write software for the moment just before an idea takes shape. A blank sketchbook can be daunting. A window onto yesterday’s notes or a choice of two colors is often enough to get moving.",
  email: "rowan@example.com",
  work: [
    {
      id: "drift",
      title: "Drift",
      intro: "A drawing surface that keeps the texture of a dry brush.",
      role: "Drawing engine",
      year: "2026",
      stack: "TypeScript, Canvas",
      route: ["Sample the pen", "Respace the line", "Lay down grain"],
      problem: "Fast marks came out as dotted lines on older tablets.",
      decision:
        "I place bristles at equal distances along a stroke, then pool small stamps so lifting a pen never interrupts the next mark.",
      tradeoff:
        "Higher spacing saves work, but tight corners show gaps. The eraser uses the same path at half the spacing.",
      status:
        "I compare recordings of the same stroke sampled at three rates. Corners still need a lighter touch.",
    },
    {
      id: "relay",
      title: "Relay",
      intro: "A light table for comparing two scans of a sketch.",
      role: "Image registration",
      year: "2025",
      stack: "WebGL, DOM",
      problem:
        "A fresh scan arrives at a slightly different angle. A simple overlay makes every line look changed.",
      decision:
        "Two landmarks set translation, scale and rotation. I transform the viewing layer so the original drawings stay untouched.",
      tradeoff:
        "Wrinkled paper still drifts at the corners. A full warp would make small changes harder to trust.",
      status:
        "The comparison works with a pointer or arrow keys. A plain side-by-side view remains available.",
    },
    {
      id: "stillwater",
      title: "Stillwater",
      intro: "A field guide to the colors around a lake.",
      role: "Interface and color sampling",
      year: "2024",
      stack: "SVG, TypeScript",
      problem: "The brightest reflection kept dominating every color study.",
      decision:
        "I sample narrow bands at the shore and take the middle color from each. The reader can inspect the swatches beside the original photograph.",
      tradeoff:
        "A single bright feather can disappear from a band. A movable spot sample lets the reader bring it back.",
      status:
        "A personal study with a small archive of walks. I use text descriptions alongside the swatches.",
    },
  ],
  experience: [
    {
      dates: "2024 to present",
      role: "Independent developer",
      detail: "Drawing tools and small archives for working artists.",
    },
    {
      dates: "2022 to 2024",
      role: "Studio assistant",
      detail: "Prepared scans and built a browser for a teaching collection.",
    },
  ],
};
