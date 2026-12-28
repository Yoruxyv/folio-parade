// Change this profile. The connected project, or the first project, appears under the window.
import type { Owner } from "./types";

const profile: Owner = {
  name: "Mina Sato",
  role: "Front-end developer",
  place: "Kobe, Japan",
  about: "I build maps for people who’d rather walk. On Sundays I take the local train to the end of the line, put my phone away and try to get home before dark.",
  email: "mina@example.org",
  links: [
    { label: "GitHub cartography topic", href: "https://github.com/topics/cartography" },
    { label: "Flickr 35mm group", href: "https://www.flickr.com/groups/35mm/" },
  ],
  light: "dusk",
  onSill: ["camera", "soda"],
  projects: [
    {
      id: "tidebook",
      title: "Tidebook",
      summary: "A pocket tide chart for finding the hour you can walk across to the island.",
      role: "Design and development",
      stack: "TypeScript, SVG, IndexedDB",
      body: [
        "There’s a sandbar a few stops down the line. It disappears twice a day. I used to keep a screenshot of the tide table on my phone and a separate note about how long the crossing took.",
        "I drew the day as one continuous line. In the app I built, walkers could slide a finger across the curve or use the arrow keys to check the height at any point. I shaded the hours when the path was likely to be underwater.",
        "The paper version is the one I keep using. I printed a week of tides on one page, folded it into quarters and tucked it into my wallet. I still check the signs and the conditions at the shore.",
      ],
      image: {
        file: "projects/tidebook.svg",
        alt: "Tidebook sketch of a falling and rising tide, with a narrow band around low water.",
        caption: "Low water falls shortly before 14:00 in this sketch. The data is illustrative. Check local conditions before crossing.",
      },
      links: [{ label: "Tide prediction data", href: "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php" }],
    },
    {
      id: "blind-corner",
      title: "Blind Corner",
      summary: "A walking map that hides the route until you’ve turned the corner.",
      role: "Interface and map renderer",
      stack: "Svelte, MapLibre",
      body: [
        "My sister and I take turns choosing an end point and keeping it secret. This little map gives the other walker just enough information to make the next turn.",
        "I split the route at decision points and kept the path we’d already walked on screen. We added a shortcut to show the whole route after getting caught in a downpour.",
      ],
      links: [{ label: "MapLibre on GitHub", href: "https://github.com/maplibre/maplibre-gl-js" }],
    },
    {
      id: "after-five",
      title: "After Five",
      summary: "A card you can print with the last three trains from your stop.",
      role: "Design and implementation",
      stack: "Astro, CSS for print",
      body: [
        "The timetable on the wall at our stop is almost unreadable after sunset. I made a folding pocket version for my neighbors.",
        "The tricky bit was making room for both directions and the different weekend schedule. I set two columns back to back and used the fold itself to separate weekdays from weekends.",
      ],
    },
  ],
  interest: {
    lead: "learning",
    title: "film photography",
    related: {
      id: "tidebook",
      text: "My camera has no clock. I started pencilling tide heights on the film sleeves so I could find the same shoreline again. That’s why Tidebook lets me print the week on a slip small enough to fit in the film box.",
    },
  },
  notes: [
    { date: "2026-08-16", text: "Took the first train out with a roll of black and white. The best frame might be the one I made through the laundry on our balcony before leaving." },
    { date: "2026-07-03", text: "Finally got the little printer at the library to print Tidebook at actual size. The trick was leaving a white border wider than the printer wanted." },
  ],
};
export default profile;
