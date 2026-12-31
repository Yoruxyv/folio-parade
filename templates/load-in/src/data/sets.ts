export interface SetInfo {
  slug: string;
  format: string;
  occasion: string;
  duration: string;
  lineup: string[];
  role?: { one: string; many: string };
  needs: string[];
  provides: string[];
  updated: string;
  performance?: {
    date: string;
    place: string;
    description: string;
    credit?: string;
    file?: string;
    href?: string;
  };
  note?: string;
  image?: { file: string; alt: string };
}
export const sets: SetInfo[] = [
  {
    slug: "duo",
    format: "Acoustic duo",
    occasion: "For a listening room or a late dinner.",
    duration: "45 min",
    role: { one: "player", many: "players" },
    lineup: ["Tenor sax", "Double bass"],
    needs: [
      "Two input channels and a house PA",
      "One shared monitor",
      "A level 3 × 2 m playing area",
    ],
    provides: [
      "Clip-on sax microphone and stand",
      "Bass pickup, DI and instrument leads",
    ],
    note: "Allow 20 minutes for setup and a line check.",
    updated: "12 Dec 2026",
    performance: {
      date: "Oct 2026",
      place: "Room take",
      file: "duo.mp3",
      credit: "Duo parts for tenor and bass. Generated audio with no live players.",
      description:
        "A walking bass sets the pulse. The tenor answers in short, syncopated phrases.",
    },
  },
  {
    slug: "quintet",
    format: "Full band",
    occasion: "For a club night or festival stage.",
    duration: "2 × 40 min",
    role: { one: "player", many: "players" },
    lineup: ["Tenor sax", "Double bass", "Trumpet", "Piano", "Drums"],
    needs: [
      "Eight input channels and a house engineer",
      "Three monitor mixes and a tuned piano",
      "A dry 6 × 4 m stage with a drum riser",
    ],
    provides: [
      "Two horn microphones, bass DI and leads",
      "Drum kit, cymbals and four drum microphones",
    ],
    note: "Allow 45 minutes to set up. Plan a 20-minute interval between sets.",
    updated: "18 Dec 2026",
    performance: {
      date: "Nov 2026",
      place: "Stage take",
      file: "band.mp3",
      credit: "Five written parts with the horns trading phrases. Generated audio with no live players.",
      description:
        "Bright horn lines trade places over piano, bass and a swinging ride cymbal.",
    },
  },
];
