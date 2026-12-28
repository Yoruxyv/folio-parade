import type { Owner } from "./types";

export const cli: Owner = {
  name: "佐々木 澪", role: "Command line tools",
  links: [{ label: "CSV reference", href: "https://www.rfc-editor.org/rfc/rfc4180#section-2" }],
  projects: [
    {
      id: "parcel", title: "Parcel", status: "current",
      summary: "Checks CSV headers in a build.",
      notes: ["Pass one file path at a time. The command exits with status 1 for a missing or duplicate header. It reads quoted fields before comparing names."],
      sample: { caption: "Check one export", text: "parcel ./exports/tuesday.csv" }
    },
    {
      id: "csv-lint", title: "Comma Separated Value Header Inspector", status: "retired",
      summary: "The original shell script.",
      reason: "Splitting at every comma broke quoted column names.",
      lesson: "A header row needs the same parser as every other row.",
      replacement: { id: "parcel", kept: "Parcel preserves the exit codes used by existing builds." },
      links: [{ label: "Quoted fields", href: "https://www.rfc-editor.org/rfc/rfc4180#section-2" }]
    }
  ]
};

export const experiment: Owner = {
  name: "Ariadna Velázquez", role: "Field acoustics researcher",
  email: "ariadna@example.org",
  projects: [{
    id: "rain", title: "Rain on the footbridge", status: "retired", ended: "May 2025",
    summary: "A field trial of a contact microphone as a rain gauge.",
    reason: "Footsteps and raindrops set off the same detector. I ended the trial before the summer survey.",
    lesson: "A second microphone on an isolated post would have let me check which vibrations came from the deck.",
    notes: ["I mounted a contact microphone on a handrail and counted sharp pulses. The first dry afternoon produced a clear cluster of hits as a group crossed the bridge. I excluded the trial from the rainfall record."],
    sample: {caption: "Field notes · dry control", text: "14:06  empty deck     quiet\n14:07  walkers pass   pulses\n14:08  empty deck     quiet"}
  }]
};

// Minimal example with no history, contact, image or external dependencies.
export const single: Owner = {
  name: "Kim", role: "Software developer",
  projects: [{ id: "fold", title: "Fold", status: "current", summary: "A plain text outliner." }]
};
