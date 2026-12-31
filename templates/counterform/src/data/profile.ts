export interface Business {
  locale: string;
  currency: string;
  sign: { left: string; right: string; tagline: string; place: string };
  menu: { heading: string; edition: string; subtitle: string };
  // Add a receipt label to print this item once on the bill.
  items: {
    name: string;
    price: number;
    receipt?: string;
    hideOnMenu?: boolean;
  }[];
  receipt: {
    address: string[];
    reference: string;
    time: string;
    total: string;
    thanks: string;
  };
}

const business: Business = {
  locale: "en-IE",
  currency: "EUR",
  sign: {
    left: "Bar",
    right: "Wine",
    tagline: "Small plates",
    place: "Milano",
  },
  menu: { heading: "Menu", edition: "01", subtitle: "Neighbourhood kitchen" },
  items: [
    { name: "Green olives", price: 4, receipt: "Olives" },
    { name: "Focaccia", price: 5 },
    { name: "Salad", price: 8 },
    { name: "Rigatoni", price: 14, receipt: "Rigatoni" },
    { name: "Affogato", price: 6 },
    { name: "Coffee", price: 2, receipt: "Coffee", hideOnMenu: true },
  ],
  receipt: {
    address: ["Via Roma 25", "Milano"],
    reference: "Table 04",
    time: "13:26",
    total: "Total",
    thanks: "Thank you!",
  },
};

// Page language and example language may differ.
export const profile = {
  name: "Counterform",
  bio: "Independent type specimens",
  email: "type@counterform.example",
  lang: "en",
  demo: true,
  business,
  text: {
    skip: "Skip to licence",
    nav: "Foundry",
    faces: "Typefaces",
    licence: "Licence",
    variable: "Variable",
    regular: "Static",
    word: "Your word",
    shortWord: "Word",
    reset: "Reset word and weight",
    enlarge: "Enlarge an application",
    sign: "Street sign",
    menu: "Menu",
    receipt: "Receipt",
    weight: "Weight",
    error:
      "This font could not load. These applications are using a system font.",
    privacy: "Your text stays in this tab.",
    fallback: "Unsupported glyphs use a fallback font.",
    about: "About the face",
    credits: "Licence & credits",
    enquire: "Enquire about",
    subject: "licence enquiry",
    notice:
      "Illustrative specimen site. The typefaces belong to their credited designers.",
  },
};
