export const projects: {
  title: string;
  year: string;
  service: string;
  description: string;
  image?: string;
  alt?: string;
  caption?: string;
  inset?: { image: string; alt: string; caption?: string } | null;
  experimentalInk?: boolean;
}[] = [
  {
    title: "Orbit",
    year: "2026",
    service: "Visual identity, print",
    description:
      "An independent architecture review needed covers that readers could recognise from a distance. A single looping line changes density with each issue. The same geometry carries across the masthead, stock cards and annual index.",
    image: "orbit.webp",
    alt: "Blue publication with a looping white spiral on its cover",
    caption: "Orbit · Cover system",
    inset: {
      caption: "Coil applied to stationery",
      image: "stock.webp",
      alt: "Blue business cards repeating the coil",
    },
  },
  {
    title: "Fika",
    year: "2025",
    service: "Packaging, strategy",
    description:
      "A roaster wanted a reusable tin with no disposable sleeve. I reduced the label to a single word and a coloured full stop. The base holds the batch details on a removable paper seal.",
    image: "fika.webp",
    alt: "Cream coffee tins with black lettering and a red dot",
    inset: null,
  },
  {
    title: "Tilt",
    year: "2024",
    service: "Campaign, posters",
    description:
      "A dance collective needed the same name to read on a phone and from across a street. We built the wordmark from cut paper, then tested it at full size on a wall before printing the season run.",
    image: "tilt.webp",
    alt: "Black condensed lettering on a vivid green street poster",
    inset: null,
  },
];
