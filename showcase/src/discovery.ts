// Guide connections belong to the collection. The independent ZIPs can stay self-contained.
const alsoConsider: Partial<Record<string, string>> = {
  bitfield: "cold-open",
  noctilume: "pocket-borough",
  sidecar: "last-train-home",
  upstream: "parting-line",
  overprint: "copy-night",
  "right-build": "press-start-here",
  "second-edition": "double-bill",
  looseleaf: "visiting-hours",
  "first-run": "low-water",
  "jam-parade": "one-person-club",
};

export function alternatives(slug: string, related: string[]) {
  const extra = alsoConsider[slug];
  return extra ? [...related, extra] : related;
}

// Common search terms missing from the catalogue titles and guide text.
export const searchAliases: Partial<Record<string, string>> = {
  looseleaf: "CV curriculum vitae",
  "second-edition": "blog",
  "load-in": "musician band",
  "right-build": "installers releases",
  "first-run": "command line terminal",
  sidecar: "blog RSS feed releases",
  aftertalk: "conference schedule",
  "press-start-here": "indie game landing page",
  "visiting-hours": "link in bio",
};

// These describe the treatment of a page, separately from who it is for.
export const styles: Record<string, string> = {
  looseleaf: "Illustrated notebook",
  daymark: "Editorial desk",
  bitfield: "Interactive diagrams",
  noctilume: "Experimental canvas",
  northfall: "Photographic",
  sill: "Architectural drawings",
  "jam-parade": "Animated illustration",
  "second-edition": "Editorial typography",
  estuary: "Illustrated field notes",
  overprint: "Graphic print",
  counterform: "Interactive typography",
  switchback: "Illustrated maps",
  footfall: "Interactive audio",
  dailies: "Cinematic",
  "witness-mark": "Prototype renders",
  selvedge: "Editorial photography",
  "half-past": "Menu photography",
  gutter: "Comic art",
  trestle: "Furniture renders",
  "load-in": "Gig poster",
  upstream: "Editorial timeline",
  "right-build": "Interactive selector",
  callout: "Workshop signage",
  "first-run": "Illustrated CLI guide",
  sidecar: "Editorial journal",
  "in-scope": "Print layout",
  "screen-test": "Cinematic",
  aftertalk: "Event posters",
  cutaway: "Interactive diagrams",
  "bench-check": "Field manual",
  "cold-open": "Kinetic typography",
  "pocket-borough": "Pixel art",
  "last-train-home": "Animated landscape",
  "parting-line": "Mechanical illustration",
  "copy-night": "Two-color print",
  "press-start-here": "Cinematic game art",
  "double-bill": "Illustrated film poster",
  "visiting-hours": "Minimal calling card",
  "low-water": "Illustrated landscape",
  "one-person-club": "Anime-inspired illustration",
};
