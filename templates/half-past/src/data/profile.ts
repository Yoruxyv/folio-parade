export const profile = {
  name: "Farina",
  bio: "Bakery & kitchen",
  lang: "en",
  email: "ciao@farina.example",
  demo: true,
} satisfies {
  name: string;
  bio: string;
  lang: string;
  email: string;
  demo: boolean;
};
