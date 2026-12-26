interface Variant {
  slug: string;
  label: string;
  file?: string;
  image?: string;
  description: string;
  rule: string;
  credit: string;
}
export interface Cue {
  slug: string;
  action: string;
  role: string;
  variants: Variant[];
}
export const cues: Cue[] = [
  {
    slug: "step",
    action: "Step",
    role: "Footsteps for a third-person exploration game. Event design & editing.",
    variants: [
      {
        slug: "gravel",
        label: "Gravel",
        file: "gravel.mp3",
        image: "gravel.webp",
        description:
          "A soft scuff, then a hard crack with a scatter of loose grit.",
        rule: "Read the surface at heel contact. On loose ground, let the grit decay across the next step.",
        credit: "OpenAI Sound · edited for this study",
      },
      {
        slug: "wood",
        label: "Floorboards",
        file: "wood.mp3",
        image: "wood.webp",
        description:
          "A round, hollow knock. Listen for the short squeak between impacts.",
        rule: "On timber, trigger a low knock per footfall. Let the board creak only when the player shifts weight.",
        credit: "OpenAI Sound · edited for this study",
      },
    ],
  },
  {
    slug: "latch",
    action: "Lock",
    role: "A mechanical door cue. Timing & editing.",
    variants: [
      {
        slug: "latch",
        label: "Steel latch",
        file: "latch.mp3",
        image: "latch.webp",
        description: "Two bright clicks, a spring and a heavier metal catch.",
        rule: "Trigger on bolt travel. Suppress retriggers until the handle returns.",
        credit: "OpenAI Sound · edited for this study",
      },
    ],
  },
];
