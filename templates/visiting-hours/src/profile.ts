import type { Owner } from "./owner";
// Replace this record. Delete 'linkBack' to omit the badge and its route.
// The URL is the public address of your site, including any subdirectory.
export const profile: Owner = {
  name: "Hana Mori",
  introduction: "I write software in Kyoto. I built Pot Log to track which herbs survive the winter on my balcony.",
  links: [
    { label: "Gardening topic on GitHub", href: "https://github.com/topics/gardening" },
    { label: "Public list of plant sightings on iNaturalist", href: "https://www.inaturalist.org/observations?place_id=any&taxon_id=47126" },
  ],
  email: "hana@example.org",
  linkBack: { url: "https://hana.example/", label: "hana" },
};
