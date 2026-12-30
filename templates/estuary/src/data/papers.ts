export interface Publication {
  slug?: string;
  title: string;
  year: string;
  authors: string;
  venue: string;
  finding?: string;
  abstract?: string;
  url?: string;
  doi?: string;
  dataset?: string;
  code?: string;
  bibliography?: string;
  citation?: string;
  sample?: boolean;
}
export const papers: Publication[] = [
  {
    slug: "creek-edges",
    finding: "Sheltered inside bends retained more seedlings after high water.",
    title: "How creek edges shape the return of mangrove seedlings",
    authors: "M. Tan and L. Noor",
    year: "2026",
    venue: "Coastal Field Papers, 8(2), 42–57",
    abstract:
      "We followed marked seedlings along paired bends of three tidal creeks. Sheltered inside bends retained more seedlings after high water. We describe a low-cost survey design for comparing edges before choosing a planting site.",
    sample: true,
    url: "",
  },
  {
    title: "Listening for kingfishers at the turn of the tide",
    authors: "M. Tan",
    year: "2025",
    venue: "Estuary Letters, 12(4), 81–89",
    abstract:
      "A field recorder hears the nearest motorboat as clearly as the nearest bird. I paired timed listening walks with recordings and found that the quiet interval just before flood tide gave the most consistent counts at our two sites.",
    sample: true,
    url: "",
  },
  {
    title: "A field protocol for mapping small tidal pools",
    authors: "L. Noor, M. Tan and I. Surya",
    year: "2023",
    venue: "Open Shore Methods, 3(1), 1–11",
    abstract:
      "Pools can appear and vanish over the course of a morning. We present a repeat-photography method tied to water level, with instructions for recording dry observations alongside inundated ones.",
    sample: true,
    url: "",
  },
];
