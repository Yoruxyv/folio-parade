import type { Owner } from "../club";

export const owner: Owner = {
  lang: "en",
  name: "Emi Kuroda",
  role: "Accessibility engineer",
  room: "One-Person Club",
  email: "emi@example.com",
  fold: "coral",
  bio: "I build interfaces for charts and maps. I also keep an observation log from the roof of our apartment block, six floors above the fish market. The club is just me and a paper bird called Mugi.",
  experience: ["Coastline Lab · Frontend engineer, 2024–present", "Index House · Data visualization, 2021–24"],
  clubs: [
    { id: "software", name: "Software", light: "morning", cloth: "check", fabric: "#308479", props: "drawing" },
    { id: "astronomy", name: "Astronomy", light: "evening", cloth: "star", fabric: "#364378", props: "orbit" },
  ],
  works: [
    {
      id: "roof-map",
      title: "Roof Map",
      role: "Design & development",
      detail: "A keyboard-friendly star chart for tracking clear nights.",
      image: {
        file: "roof-map.svg",
        alt: "A midnight-blue sky map. A week of observations is missing from the arc above the rooftops.",
      },
      notes: [
        "Every date is a keyboard stop. A screen reader announces the missing nights, too.",
        "That little gap is the week our roof was locked. I watched the moon from the stairs instead.",
      ],
      story:
        "My first version skipped dates with no reading. With a screen reader it sounded like every night had been clear. Now each night is a stop, including the unknown ones. The chart and the text list both come from one log.",
      tools: ["TypeScript", "SVG", "VoiceOver"],
      sample: "14 Jun   visible\n15–21 Jun   no observation\n22 Jun   visible",
    },
    {
      id: "night-bus",
      title: "Night Bus",
      role: "Tool author",
      detail: "A tiny command that checks the last bus home.",
      sample: "$ night-bus pier\n22:46  •  7 min\n23:18  •  last",
      notes: [
        "A timetable turned into three lines of text. Even the last bus has a label you can hear.",
        "The first time I took my telescope to the pier, I walked home. Never again.",
      ],
      story:
        "A downloaded timetable makes this useful without a signal. A trip past midnight stays attached to its service day. I check that boundary with a tiny test timetable before I travel.",
      tools: ["Python", "GTFS"],
    },
    {
      id: "echo",
      title: "Echo Notes",
      role: "Interface engineer",
      detail: "A field recorder that bookmarks a sound by touch.",
      image: { file: "tape.svg", alt: "A field recording with three marked peaks in the waveform." },
      notes: [
        "The shape of a recording is lovely. The useful part is jumping to a mark without seeing it.",
        "Most of my sky recordings are actually gulls. The third marker is a very loud one.",
      ],
      story:
        "I kept losing a sound while looking for the record button. One key makes a mark and a second passes through each mark in order, with a timestamp that can be read aloud.",
      tools: ["Web Audio", "IndexedDB"],
    },
  ],
};
