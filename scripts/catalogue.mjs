import { readFileSync, writeFileSync } from "node:fs";
import site from "../config/site.json" with { type: "json" };

// Each starter gets one shelf here. The website can list it under several filters.
// Short captions leave room for the screenshot and links on small screens.
const shelves = {
  "Developer portfolios": {
    looseleaf: "Turn student projects into a notebook and a printable résumé.",
    "parting-line": "Pull a system apart to show the engineering rule you wrote.",
    "pocket-borough": "Give each coding project its own shop on a pixel-art street.",
    "cold-open": "Pair a playable app demo with your development credits.",
    bitfield: "Explain an engineering constraint, your decision and the result.",
    upstream: "Show your open source work across code, reviews and translations.",
    "murmur": "Lead from a living sunset into engineering field notes.",
    "hand-to-hand": "Pass a patch between author and reviewer.",
    "breathing-room": "Compress a type poster to find projects that share skills.",
    "fold-distance": "Fold an engineering timeline to compare decisions.",
    "penumbra": "Turn two receipts into a key and inspect the retry.",
    "key-travel": "Use a working keyboard to visit accessibility cases.",
  },
  "Creative portfolios": {
    "jam-parade": "Take illustration enquiries for a particular print or commission.",
    northfall: "Sequence a photo series and let visitors magnify the details.",
    daymark: "Walk a client through a product or UX design decision.",
    overprint: "Show how a brand identity works across different surfaces.",
    sill: "Pair architectural photographs with plans and detail drawings.",
    selvedge: "Show how a garment fits and how you constructed it.",
    counterform: "Let visitors try their own words in a type specimen.",
    dailies: "Tie each VFX credit to the right shot in your reel.",
  },
  "Software and tools": {
    "right-build": "Match your app’s installer to the visitor’s platform and processor.",
    "first-run": "Show a working CLI command and how to fix a failed run.",
    "screen-test": "Walk through a mobile app feature one screen at a time.",
    cutaway: "Trace your tool’s output back to the source text.",
    "copy-night": "Turn a software release into a printable flyer.",
    "low-water": "Show what replaced a retired tool and how to migrate.",
    "two-ways-to-say-it": "Turn a shop sign to explain two meanings of one word.",
    "photo-finish": "Race two implementations on one clock.",
  },
  "Games and creative coding": {
    "press-start-here": "Launch an indie game with screenshots and a press kit.",
    switchback: "Map a game level and show what changed after a playtest.",
    footfall: "Compare game sound cues recorded for the same action.",
    noctilume: "Exhibit playable sketches alongside their source code.",
  },
  "Local businesses and services": {
    "half-past": "Publish café menus and hours by branch and service.",
    callout: "Show which repair jobs you cover in each district.",
    trestle: "Offer furniture sizes and finishes before taking enquiries.",
    "in-scope": "Help freelance clients define a brief and agree on deliverables.",
  },
  "Writing and research": {
    "second-edition": "Publish a new essay collection and keep back issues readable.",
    gutter: "Publish comic pages in sequence with transcripts.",
    sidecar: "Keep a technical project journal with a feed.",
    estuary: "Share research papers with abstracts and copyable citations.",
    "thread-count": "Reorder woven strips to explain late data.",
    "field-glass": "Inspect an illustration and explore the project catalogue.",
  },
  "Personal sites": {
    "last-train-home": "Connect a development project with a personal interest.",
    "one-person-club": "Exhibit a creation and its backstory on opposite sides of a card.",
    "visiting-hours": "Publish a personal link page and share a badge.",
    "double-bill": "Recommend a film, book or game through another work.",
  },
  "Events and workshops": {
    aftertalk: "Keep meetup talks, slides and recordings together.",
    "load-in": "Share your band’s lineup and the stage setup it needs.",
    "bench-check": "Adapt a workshop checklist to the kit each student has.",
    "witness-mark": "Document a hardware prototype, a failed trial and a retest.",
  },
};

const read = path => readFileSync(path, "utf8");
const start = "<!-- catalogue:start -->";
const end = "<!-- catalogue:end -->";
const anchor = text => text.toLowerCase().replace(/[·&]/g, "").replaceAll(" ", "-");

export function catalogueSlugs() {
  return Object.values(shelves).flatMap(shelf => Object.keys(shelf));
}

export function updateCatalogue(markdown, live = true) {
  const origin = live ? site.origin : "";

  const parts = markdown.split(/<!-- catalogue:(?:start|end) -->/);
  if (parts.length !== 3 || !markdown.includes(start) || markdown.indexOf(start) >= markdown.indexOf(end)) {
    throw Error("Expected one pair of catalogue markers in README.md");
  }
  const headings = read("docs/previews.md").split("\n").filter(line => line.startsWith("## "));
  const sections = Object.entries(shelves).map(([heading, shelf]) => {
    const cards = Object.entries(shelf).map(([slug, caption]) => {
      const folder = "templates/" + slug + "/";
      const { name, number } = JSON.parse(read(folder + "template.json"));
      const title = headings.find(line => line.startsWith("## " + name + " · "))?.slice(3);
      if (!title) throw Error("Missing preview heading for " + slug);
      const preview = "docs/previews.md#" + anchor(title);
      const image = "showcase/public/previews/" + slug + "-small.webp";
      return {
        title: String(number).padStart(2, "0") + " · [" + name + "](" + folder + ")",
        picture: "[![" + name + " desktop and phone comparison](" + image + ")](" + preview + ")",
        caption: live ? caption + "<br>[Guide](" + origin + "/portfolios/" + slug +
          "/) · [Demo](" + origin + "/templates/" + slug + "/) · [ZIP](" + origin + "/downloads/" + slug + ".zip)" : caption,
      };
    });
    const tables = [];
    for (let i = 0; i < cards.length; i += 2) {
      const pair = cards.slice(i, i + 2);
      const row = key => "| " + pair.map(card => card[key]).join(" | ") + " |";
      tables.push([
        row("title"), "| " + pair.map(() => "---").join(" | ") + " |",
        row("picture"), row("caption"),
      ].join("\n"));
    }
    return "### " + heading + "\n\n" + tables.join("\n\n");
  });
  const jumps = Object.keys(shelves).map(heading => "[" + heading + "](#" + anchor(heading) + ")");
  const lead = live
    ? ["[gallery]: " + origin + "/", "**[Open the live gallery ↗](" + origin + "/)**"]
    : ["[gallery]: #preview-the-collection"];
  return parts[0] + [start, ...lead, jumps.join(" · "), ...sections, end].join("\n\n") + parts[2];
}

if (import.meta.main) writeFileSync("README.md", updateCatalogue(read("README.md")));
