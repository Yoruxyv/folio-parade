export interface Dish {
  title: string;
  detail?: string;
  price: number | string;
}
export interface Service {
  id: string;
  label: string;
  tone: "day" | "night";
  greeting?: string;
  hours: string;
  reviewed: string;
  sections: { title: string; dishes: Dish[] }[];
  photo?: { file: string; small?: string; alt: string; caption: string };
  destination?: { label: string; url: string };
}
export interface Branch {
  id: string;
  title: string;
  address: string;
  directions?: string;
  opening: string;
  exception?: string;
  currency: string;
  locale: string;
  services: Service[];
}
const morning: Service = {
  id: "morning",
  label: "Morning",
  tone: "day",
  hours: "7:30 am – 2 pm",
  reviewed: "2026-12-18",
  photo: {
    file: "morning.webp",
    small: "morning-small.webp",
    alt: "A tray of golden, deeply layered butter croissants",
    caption: "Butter croissant",
  },
  sections: [
    {
      title: "From the oven",
      dishes: [
        {
          title: "Butter croissant",
          detail: "Cultured butter, slow-fermented dough",
          price: 3.5,
        },
        {
          title: "Cardamom knot",
          detail: "Brown sugar, orange zest, green cardamom",
          price: 4,
        },
        {
          title: "Pain au chocolat",
          detail: "Dark chocolate folded into our house pastry",
          price: 4.5,
        },
        {
          title: "Ricotta toast",
          detail: "Country loaf, lemon, honey and sea salt",
          price: 7.5,
        },
      ],
    },
    {
      title: "Coffee & more",
      dishes: [
        { title: "Espresso", price: 2 },
        { title: "Flat white", price: 3.5 },
        { title: "Blood orange soda", price: 4.5 },
      ],
    },
  ],
};
const evening: Service = {
  id: "supper",
  label: "Supper",
  tone: "night",
  hours: "6 pm – 10 pm",
  reviewed: "2026-12-19",
  photo: {
    file: "evening.webp",
    small: "evening-small.webp",
    alt: "A blistered white pizza with melted cheese and herbs",
    caption: "Bianca della casa",
  },
  sections: [
    {
      title: "After sundown",
      dishes: [
        {
          title: "Bianca della casa",
          detail: "Mozzarella, herbs, roasted garlic and olive oil",
          price: 14,
        },
        {
          title: "Tomato & basil",
          detail: "Crushed tomatoes, fior di latte, fresh basil",
          price: 12,
        },
        {
          title: "Wild mushroom",
          detail: "Oyster mushrooms, taleggio and thyme",
          price: 16.5,
        },
        {
          title: "Fennel salad",
          detail: "Blood orange, toasted almonds and mint",
          price: 8,
        },
      ],
    },
    {
      title: "Something sweet",
      dishes: [
        { title: "Espresso affogato", price: 5 },
        { title: "Lemon crostata", price: 6 },
      ],
    },
  ],
};
export const menus: Branch[] = [
  {
    id: "brera",
    title: "Brera",
    address: "Via Madonnina, Brera, Milan",
    directions:
      "https://www.google.com/maps/search/?api=1&query=Via+Madonnina+Brera+Milano",
    opening: "Tue – Sun · 7:30 am – 2 pm & 6 pm – 10 pm",
    currency: "EUR",
    locale: "en-IE",
    services: [
      { ...morning, greeting: "Good morning" },
      { ...evening, greeting: "Good evening" },
    ],
  },
  {
    id: "isola",
    title: "Isola",
    address: "Via Borsieri, Isola, Milan",
    directions:
      "https://www.google.com/maps/search/?api=1&query=Via+Borsieri+Isola+Milano",
    opening: "Wed – Mon · 8 am – 4 pm",
    currency: "EUR",
    locale: "en-IE",
    services: [
      {
        ...morning,
        hours: "8 am – 4 pm",
        label: "All day",
        reviewed: "2026-12-20",
        sections: [
          {
            title: "Baker’s favourites",
            dishes: [
              {
                title: "Butter croissant",
                detail: "Cultured butter, slow-fermented dough",
                price: 3,
              },
              {
                title: "Apricot brioche",
                detail: "Apricot jam and vanilla custard",
                price: 4.5,
              },
              {
                title: "Fontina focaccia",
                detail: "Rosemary, caramelised onion and fontina",
                price: 8,
              },
            ],
          },
          morning.sections[1],
        ],
      },
    ],
  },
];
