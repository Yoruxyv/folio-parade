export const profile: {
  title: string;
  name: string;
  bio: string;
  about?: string[];
  site: string;
  lang: string;
  email?: string;
  example?: boolean;
} = {
  title: "Overtone",
  name: "Alix Rowan",
  bio: "I write audio software and keep notes on the sounds that get away.",
  about: [
    "I’m an independent software engineer working with people who make field recordings. Most weeks I split my time between a recorder, a pair of headphones and a collection of very short test files.",
    "I maintain Drift and Spool. Before that I built the first version of Flare for a listening room. I keep the old notes here because people still use those builds.",
    "I leave the original text in place when a later test changes my advice. Each correction points back to the passage that prompted it.",
  ],
  site: "https://overtone.example/", // Absolute public journal directory, including any subfolder
  lang: "en-GB",
  example: true,
};
