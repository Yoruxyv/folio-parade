export interface Family {
  slug: string;
  title: string;
  font: string;
  sample: string;
  designer: string;
  about: string;
  license: string;
  terms?: string;
  coverage?: string;
  weight: number;
  axis?: { min: number; max: number };
}
export const families: Family[] = [
  {
    slug: "bricolage",
    title: "Bricolage Grotesque",
    font: "bricolage.woff2",
    sample: "Sotto",
    designer: "Mathieu Triay and the Bricolage Grotesque Project Authors",
    about:
      "A sharp turn at the shoulder, a dip in the crossbar. Follow the shape of the same word from across the street to the line at the foot of a receipt.",
    weight: 780,
    axis: { min: 200, max: 800 },
    license: "SIL Open Font License 1.1",
    terms: "bricolage-OFL.txt",
    coverage: "Latin subset. Try Café, Straße or São Paulo.",
  },
  {
    slug: "young-serif",
    title: "Young Serif",
    font: "young-serif.woff2",
    sample: "Orto",
    designer: "Bastien Sozoo and the Young Serif Project Authors",
    about:
      "Heavy curves meet brisk, pointed serifs. This single regular cut gets its rhythm from the space between the letters.",
    weight: 400,
    license: "SIL Open Font License 1.1",
    terms: "young-serif-OFL.txt",
    coverage: "Latin subset, regular cut.",
  },
];
