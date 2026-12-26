export interface Shot {
  slug: string;
  name: string;
  range?: [number, number];
  mine: string;
  supplied: string;
  collaborators?: string;
}
export interface Reel {
  slug: string;
  title: string;
  role: string;
  description: string;
  shots: Shot[];
  poster?: string;
  video?: string;
  alternate?: string;
  captions?: string;
  captionLanguage?: string;
}
export const reels: Reel[] = [
  {
    slug: "umbra",
    title: "Umbra",
    role: "Look development & compositing",
    video: "umbra.mp4",
    alternate: "umbra.webm",
    poster: "f0.webp",
    description:
      "A small moon passes a ringed gas giant. Cut to a sun lifting above the cloud tops. Silent, 12 seconds.",
    shots: [
      {
        slug: "crossing",
        name: "Ring crossing",
        range: [0, 6],
        mine: "Built the planet and moon. Projected the shadow of the rings onto the cloud bands.",
        supplied: "No supplied plates. Procedural planet, moon and star field.",
        collaborators: "Solo study · CG, lighting and grade",
      },
      {
        slug: "sunrise",
        name: "First light",
        range: [6, 12],
        mine: "Isolated the bright limb and introduced a warm flare as the sun clears the atmosphere.",
        supplied: "Planet from shot 01, seen from a second camera.",
        collaborators: "Solo study · camera and composite",
      },
    ],
  },
];
