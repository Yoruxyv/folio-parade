export interface Image {
  file: string;
  alt: string;
}
export interface Look {
  slug: string;
  title: string;
  collection: string;
  role: string;
  material: string;
  hero?: Image;
  maker: string;
  credit?: string;
  reference?: string;
  features: {
    slug: string;
    name: string;
    method: string;
    reason: string;
    detail?: Image;
  }[];
}
export const looks: Look[] = [
  {
    slug: "ember",
    title: "Ember",
    collection: "Line & volume",
    role: "Silhouette research",
    material: "Silk, cotton",
    maker: "Madame Elise, c. 1875",
    credit: "The Metropolitan Museum of Art · C.I.69.14.5a–c",
    reference: "https://www.metmuseum.org/art/collection/search/84434",
    hero: {
      file: "ember.webp",
      alt: "Red silk ball gown on a mannequin, dark floral trim crossing the skirt diagonally.",
    },
    features: [
      {
        slug: "gathers",
        name: "Gathered drape",
        method:
          "The front is drawn into two curved falls, with a narrow dark border following each fold.",
        reason:
          "In my draping study I would pin the curve before cutting the border. The embroidered line makes every change of direction visible.",
        detail: {
          file: "fold.webp",
          alt: "Ruffled red folds frame a curved band of dark floral trim.",
        },
      },
      {
        slug: "edge",
        name: "Floral border",
        method: "Raised black leaves overlap the pleats in a continuous trail.",
        reason:
          "At arm’s length the leaves separate. Across a room they read as one long stroke.",
        detail: {
          file: "leaf.webp",
          alt: "Close view of the black vine trim against red fabric.",
        },
      },
      {
        slug: "train",
        name: "Trailing volume",
        method:
          "From the side, the skirt extends well beyond the fitted waist.",
        reason:
          "The profile makes the weight distribution easier to study than a front view alone.",
        detail: {
          file: "trail.webp",
          alt: "Three-quarter back view of the red train.",
        },
      },
    ],
  },
  {
    slug: "tide",
    title: "Tide",
    collection: "Line & volume",
    role: "Textile research",
    material: "Silk",
    maker: "House of Worth, c. 1872",
    credit: "The Metropolitan Museum of Art · 46.25.1a–d",
    reference: "https://www.metmuseum.org/art/collection/search/81112",
    hero: {
      file: "sage.webp",
      alt: "A teal silk gown seen from the side with horizontal bands of pale trim and a gathered back.",
    },
    features: [
      {
        slug: "pleats",
        name: "Back pleating",
        method:
          "Horizontal stripes end at the side. Draped fabric continues into a train behind the waist.",
        reason:
          "The change in texture separates the narrow front panel from the generous back.",
        detail: {
          file: "back.webp",
          alt: "The green silk train seen from the rear quarter.",
        },
      },
    ],
  },
];
