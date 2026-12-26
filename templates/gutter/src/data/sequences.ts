export interface Folio {
  slug: string;
  folio: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  transcript: string;
  original?: string;
  spread?: boolean;
}
export interface Sequence {
  slug: string;
  title: string;
  direction: "rtl" | "ltr";
  roles: string;
  credits?: string;
  openingSingle?: boolean;
  pages: Folio[];
}
export const sequences: Sequence[] = [
  {
    slug: "last-light",
    title: "Last Light",
    roles: "Story, art & lettering",
    direction: "ltr",
    credits: "Six-page story · example edition",
    pages: [
      {
        slug: "1",
        folio: "01",
        image: "p1.webp",
        width: 1440,
        height: 2040,
        alt: "Three white birds and a striped lighthouse against a red moon.",
        transcript:
          "On the longest night, the lighthouse went dark. A flock of terns crosses a black headland.",
      },
      {
        slug: "2",
        folio: "02",
        image: "p2.webp",
        width: 1440,
        height: 2040,
        alt: "A ferry in rough water. A dark lantern room and a tern in flight.",
        transcript:
          "The last ferry had lost its way. The windows of the boat glow, but the lantern is empty. A tern banks away.",
      },
      {
        slug: "3",
        folio: "03",
        image: "p3.webp",
        width: 1440,
        height: 2040,
        alt: "A tern climbs toward a golden crescent.",
        transcript:
          "So Tern stole… Three birds climb away from the unlit tower. A spark glints on the moon.",
      },
      {
        slug: "4",
        folio: "04",
        image: "p4.webp",
        width: 1440,
        height: 2040,
        alt: "A bird takes a star in its beak and drops it into the lantern.",
        transcript:
          "…a spark from the moon. Tern dives. The spark lands inside the lantern with a TIK.",
      },
      {
        slug: "5",
        folio: "05",
        image: "p5.webp",
        width: 1440,
        height: 2040,
        alt: "A beam sweeps out over the ferry.",
        transcript:
          "For one bright minute, the lamp burns gold. A wide beam finds the small ferry below the rocks.",
      },
      {
        slug: "6",
        folio: "06",
        image: "p6.webp",
        width: 1440,
        height: 2040,
        alt: "The ferry reaches the dock. Three terns fly off at dawn.",
        transcript:
          "…every window was home. The ferry makes port under a yellow sky. The birds head out to sea. End.",
      },
    ],
  },
];
