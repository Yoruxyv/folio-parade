interface Finish {
  id: string;
  name: string;
  colour?: string;
}
export interface Variant {
  id: string;
  title: string;
  unit: "cm" | "mm" | "in";
  length: number;
  depth: number;
  height: number;
  extended?: number;
  finishes: Finish[];
  price?: string;
  lead?: string;
}
export interface Piece {
  id: string;
  title: string;
  material: string;
  description: string;
  image?: { file: string; small?: string; alt: string; caption: string };
  variants: Variant[];
}
const oil = { id: "oil", name: "Natural oil", colour: "#955736" };
const smoke = { id: "smoke", name: "Smoked", colour: "#4e3325" };
export const pieces: Piece[] = [
  {
    id: "field",
    title: "Field Table",
    material: "Solid walnut",
    description:
      "Two splayed frames carry a divided top. The low rail leaves the long edges clear for knees, chairs and one more place at dinner.",
    image: {
      file: "field.webp",
      small: "field-small.webp",
      alt: "A closed walnut dining table with two splayed trestles and a shallow bowl",
      caption: "160 cm closed, natural oil · Studio render",
    },
    variants: [
      {
        id: "160",
        title: "160 cm",
        unit: "cm",
        length: 160,
        depth: 88,
        height: 74,
        extended: 220,
        finishes: [oil, smoke],
      },
      {
        id: "190",
        title: "190 cm",
        unit: "cm",
        length: 190,
        depth: 95,
        height: 74,
        extended: 270,
        finishes: [oil, smoke],
      },
    ],
  },
  {
    id: "beam",
    title: "Beam Bench",
    material: "Solid walnut",
    description:
      "A single long seat rests on a pair of narrow frames. A through rail joins them just above the floor.",
    image: {
      file: "bench.webp",
      small: "bench-small.webp",
      alt: "A low walnut bench on two timber frames",
      caption: "126 cm, natural oil · Studio render",
    },
    variants: [
      {
        id: "126",
        title: "126 cm",
        unit: "cm",
        length: 126,
        depth: 39,
        height: 45,
        finishes: [oil],
      },
    ],
  },
];
