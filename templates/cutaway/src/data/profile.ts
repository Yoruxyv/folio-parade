import type { Profile } from "./types";

export const profile: Profile = {
  name: "Pipdocket",
  description: "Check a pick list against the produce order that came in by text. Explore two recorded examples from Pipdocket, a fictional tool for market growers.",
  headline: ["From text", "to crate."],
  intro: "Turn produce orders into pick lists. Choose a line to check the buyer’s exact words.",
  lang: "en",
  version: "1.4",
  fictional: true,
  // Or use "rings", "pages" or { file: "cover.webp", alt: "..." } from src/images/.
  illustration: "citrus",
  theme: "grove",
  guide: [
    { title: "Start with one order", text: "A grower puts one buyer’s messages in Pipdocket, in the order they arrived. Each item keeps a link to the words that put it on the list." },
    { title: "Check the changes", text: "“Instead” replaces an earlier amount. “Another” adds to it. Read both messages before packing the final quantity." },
    { title: "Ask before picking", text: "An unclear amount or a missing detail stays open. Check with the buyer and update the order before the crate leaves the farm." },
  ],
};
