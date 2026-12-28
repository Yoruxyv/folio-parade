import type { Motif, Paint } from "./art/shops.ts";

import { proof } from "./samples/reading-order.ts";
import code from "./samples/reading-order.ts?raw";

export type Project = {
  /** Stable, unique lowercase URL slug. */
  id: string;
  title: string;
  summary: string;
  /** What you personally built or decided. */
  contribution: string;
  /** A concrete example or excerpt. Optional for projects with a picture. */
  example?: string;
  image?: { file: string; alt: string };
  stack?: string[];
  snippet?: string;
  source?: string;
  live?: string;
  shop?: Motif;
  paint?: Paint;
};

export type Portfolio = {
  name: string;
  role: string;
  email: string;
  bio?: string;
  github?: string;
  projects: Project[];
};

// Edit here. One record makes one address and one permanent work page.
export const profile: Portfolio = {
  name: "Mira Finch",
  role: "Developer of tools for artists",
  email: "mira@example.org",
  bio: "I share a studio with two comic artists. I build the little tools we need between penciling a page and sending a finished book to the printer.",
  projects: [
    {
      id: "inkwell",
      title: "Inkwell",
      shop: "press",
      summary: "A panel-order checker for comics that read in either direction.",
      contribution: "I wrote the panel sorter and its page preview. Our editor sometimes exports panels in drawing order. I group them by row guide, then compare their positions with the export. Flipping the reading direction reverses each row on its own.",
      stack: ["TypeScript", "SVG"],
      image: { file: "inkwell.svg", alt: "A harbor at dusk in five panels. A, B and C are on the upper guide. D and E are below." },
      example: proof,
      snippet: code,
    },
    {
      id: "clover",
      title: "Clover",
      shop: "glasshouse",
      summary: "A little command-line press for folding loose pages into a booklet.",
      contribution: "I built the page sorter and the duplex preview. A missing page gets an explicit blank so the back of each sheet still lines up when you fold the stack.",
      stack: ["Go", "PDF"],
      example: "$ clover plan --pages 7\nSheet 1   front [– 1]   back [2 7]\nSheet 2   front [6 3]   back [4 5]",
    },
    {
      id: "starglass",
      title: "Starglass",
      shop: "observatory",
      summary: "A palette picker that shows which ink pairs stay legible in small type.",
      contribution: "I added a luminance check to the color picker and made the swatch list work from a keyboard. It compares two samples before paper or ink texture is applied.",
      stack: ["Svelte", "TypeScript"],
      example: "Lettering  #FFFFFF\nPaper      #333333\nContrast   12.63 to 1",
    },
    {
      id: "shortwave",
      title: "Shortwave",
      shop: "radio",
      summary: "A field recorder that turns a tap on the waveform into a labeled clip.",
      contribution: "I wrote a browser editor for an oral history booth. It keeps cuts in a sidecar file so a volunteer can try another edit without overwriting the original recording.",
      stack: ["Web Audio", "IndexedDB"],
      example: "Tape       Pier interview\nMarker     Fog signal\nIn         00:12.400\nOut        00:16.800\nDuration   4.400 s",
    },
  ],
};
