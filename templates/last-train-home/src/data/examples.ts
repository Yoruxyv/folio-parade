import type { Owner } from "../types";

export const sparse: Owner = {
  name: "Ivo",
  role: "Data engineer",
  about: "I look after the data that tells a small river charity where to take its next water sample.",
  email: "ivo@example.org",
  light: "day",
  onSill: ["soda"],
  projects: [{
    id: "reed",
    title: "Reed",
    summary: "A command-line check for duplicate sample bottles in a day’s field notes.",
    body: ["A volunteer can run Reed on the spreadsheet before leaving the river. It lists the rows to check and leaves every original measurement alone."],
    links: [{ label: "GitHub water quality topic", href: "https://github.com/topics/water-quality" }],
  }],
};

export const full: Owner = {
  name: "Sofía Marín Kobayashi",
  role: "Creative technologist",
  place: "Valencia, Spain",
  about: "I design listening tools for libraries and small museums. I grew up above a radio repair shop. Whenever a recording crackles just a little, I’m back there eating oranges at the workbench.",
  email: "sofia@example.org",
  links: [
    { label: "GitHub field recording topic", href: "https://github.com/topics/field-recording" },
    { label: "Internet Archive audio collection", href: "https://archive.org/details/audio" },
  ],
  light: "night",
  onSill: ["radio"],
  projects: [
    {
      id: "atlas",
      title: "Atlas de las calles que ya no existen",
      summary: "A searchable sound archive for streets lost when the port expanded.",
      role: "Research and engineering",
      stack: "PostGIS, Astro, WebVTT",
      body: ["Several street names on my grandmother’s tapes no longer appear on a map. Matching them against the library’s insurance plans gave me the first points for this archive.", "I made street aliases editable in a plain text file. The librarians can record a correction without erasing the original spelling. Every clip links to a timed transcript."],
      links: [{ label: "National Library of Spain", href: "https://www.bne.es/" }],
    },
    {
      id: "shore",
      title: "潮の音 · Sonidos del puerto",
      summary: "A listening route from the old customs house to the lighthouse.",
      body: ["I prototyped a self-guided walk for a small local history group. We put the track list on paper and added a text transcript for every stop."],
    },
    {
      id: "roll",
      title: "The Pianola Roll Reader",
      summary: "A scanner for the punched paper rolls in a school’s attic.",
      body: ["The perforations were faint against a wooden desk. Sliding a lamp under a sheet of frosted acrylic made them easy to detect with a phone camera."],
    },
    {
      id: "clay",
      title: "Arcilla",
      summary: "An index of the stamped marks on tiles from six local workshops.",
      body: ["A thumbnail of each tile back sits beside its maker and the streets where we found it. The grid can be filtered by shape, workshop and approximate year."],
    },
    {
      id: "seams",
      title: "La costura",
      summary: "A browser tool for matching the two sides of a torn transcript.",
      body: ["An archivist drags the two scans into place and saves the displacement as a pair of numbers. The scans themselves stay untouched."],
    },
    {
      id: "dial",
      title: "Dial",
      summary: "A large-print search panel controlled by the knob of an old radio.",
      body: ["Turning the dial moves between recordings. Pressing it reads the current label. We kept keyboard controls available for people who find the small dial hard to turn."],
    },
    {
      id: "salt",
      title: "Salitre",
      summary: "A weekly record of how the harbor wind changes the sound of the bell tower.",
      body: ["A single handheld recorder, a compass and a weather log were enough. I built a one-page viewer that keeps the same hour on different days lined up."],
    },
  ],
  interest: {
    lead: "reading",
    title: "Invisible Cities",
    related: {
      id: "atlas",
      text: "Calvino kept returning to the same city under different names. Reading him made me wonder how often our own streets change names. The atlas now accepts every spelling from the old plans.",
    },
  },
  notes: [
    { date: "2026-10-24", text: "Picked up a receiver with a beautiful chipped ivory knob. The scale lists cities in place of frequencies." },
    { date: "2026-10-16", text: "A neighbor recognized the fish seller on the eighth tape. They went to school together." },
    { date: "2026-09-22", text: "Spent most of Sunday sorting boxes of receipts. At the bottom was a hand-drawn map of the market before the roof came down." },
    { date: "2026-08-04", text: "Moved our listening sessions to the back room. From there the bells outside are in tune with the recording." },
  ],
};
