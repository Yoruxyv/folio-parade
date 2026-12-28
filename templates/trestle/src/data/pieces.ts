export interface Photo {
  file: string;
  fit?: "cover" | "contain";
  small?: string;
  alt: string;
  caption: string;
  /** Mark a reference view even when it appears only once. */
  representative?: boolean;
}

interface Finish {
  image?: Photo;
  extendedImage?: Photo;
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
  image?: Photo;
  variants: Variant[];
}
const oil = { id: "oil", name: "Natural oil", colour: "#916148" };
const smoke = { id: "smoke", name: "Smoked", colour: "#4e3325" };
// Only this demonstration uses a set of matched views. For one photograph,
// keep the image on the piece, and use plain finish records as in the bench.
function field(length: number, extended: number, depth: number): Variant {
  const finishes = [oil, smoke].map((finish) => {
    function view(open: boolean): Photo {
      const stem = `field-` + length + "-" + finish.id + (open ? "-open" : "");
      const size =
        (open ? extended : length) + " cm " + (open ? "extended" : "closed");
      return {
        file: stem + ".webp",
        small: stem + "-small.webp",
        alt: `Walnut dining table, ${size}, ${finish.name.toLowerCase()}, on two splayed timber frames`,
        caption: `${size} · ${finish.name} · Studio render`,
      };
    }
    return { ...finish, image: view(false), extendedImage: view(true) };
  });
  return {
    id: String(length),
    title: length + " cm",
    unit: "cm",
    length,
    depth,
    height: 74,
    extended,
    finishes,
  };
}

export const pieces: Piece[] = [
  {
    id: "field",
    title: "Field Table",
    material: "Solid walnut",
    description:
      "Two splayed frames carry a divided top. The low rail leaves the long edges clear for knees, chairs and one more place at dinner.",
    variants: [field(160, 220, 88), field(190, 270, 95)],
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
