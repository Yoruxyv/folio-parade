export interface Project {
  id: string;
  title: string;
  description?: string;
  archived?: boolean;
  url?: string;
  aliases?: string[];
  releases?: { id: string; label: string; date?: string; detail?: string; url?: string }[];
}

// The order here controls the project directory. Put current releases first.
export const projects: Project[] = [
  {
    id: "drift", title: "Drift", aliases: ["recorder"],
    description: "A pocket recorder for long walks. I maintain its audio engine, from the first input frame to the final write on disk.",
    releases: [
      { id: "22", label: "v2.2", date: "2026-10-21", detail: "Finalises a short block before closing the file." },
      { id: "21", label: "v2.1", date: "2026-09-02", detail: "Introduced buffered writes. This release can lose the end of a take." },
    ],
  },
  {
    id: "spool", title: "Spool",
    description: "A catalogue for recordings. I built the importer and a timeline that keeps overlapping takes in view.",
    releases: [
      { id: "14", label: "v1.4", date: "2026-10-06", detail: "Uses a separate local date for each recording day." },
      { id: "13", label: "v1.3", date: "2026-09-10", detail: "Keeps search results in the order they were recorded." },
    ],
  },
  {
    id: "flare", title: "Flare", archived: true,
    description: "A wall display for a listening room. I wrote the renderer and drew the original frequency scale. Maintenance ended in July 2026.",
  },
];
