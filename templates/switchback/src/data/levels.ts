export interface Stop {
  slug: string;
  place: string;
  observedBy: string;
  observation: string;
  change: string;
  result?: string;
  point?: [number, number];
}
export interface Level {
  slug: string;
  title: string;
  role: string;
  objective: string;
  engine?: string;
  map?: { file: string; alt: string; before?: string; beforeAlt?: string };
  stops: Stop[];
  build?: string;
  credit?: string;
}
export const levels: Level[] = [
  {
    slug: "spillway",
    title: "Spillway",
    role: "Layout & playtesting",
    engine: "Greybox study",
    objective:
      "Reach the signal tower before the floodgates open. No compass or waypoint prompts.",
    credit:
      "Original level and survey illustration. Fictional playtest scenario.",
    map: {
      file: "intake.svg",
      alt: "The footpath turns past the shelter and climbs to a bridge with two guide posts. The tower stands across the reservoir.",
      before: "first.svg",
      beforeAlt:
        "A storage block hides the bridge approach. There is no new handrail or pair of ochre markers.",
    },
    stops: [
      {
        slug: "intake",
        place: "The intake",
        observedBy: "First pass · 4 new players",
        observation:
          "Three players turned toward the shed. From the approach, a storage block hid the first stair.",
        change:
          "I moved the block uphill and cut its height. The first step now breaks the skyline before the fork.",
        point: [28.5, 64.1],
      },
      {
        slug: "crossing",
        place: "The crossing",
        observedBy: "Walkthrough · 2 players",
        observation:
          "Both players backed away from the open edge and looked for another way across.",
        change:
          "I added a continuous outside rail, keeping the reservoir visible between the posts.",
        point: [50, 43.3],
      },
      {
        slug: "signal",
        place: "Signal yard",
        observedBy: "Solo sightline check",
        observation:
          "The direct path ran past the tower door. The high flag was visible, but the entrance sat below eye level.",
        change:
          "Two ochre markers turn the final approach towards the entrance before the wall hides it.",
        point: [74.4, 33.5],
      },
    ],
  },
];
