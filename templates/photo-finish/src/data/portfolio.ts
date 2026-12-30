import type { Pair } from "../lib/traces.ts";
import { model } from "./training.ts";
type Link = { label: string; url: string };
export type Project = {
  id: string;
  name: string;
  tools: string;
  year: string;
  summary: string;
  role: string;
  issue: string;
  decision: string;
  cost: string;
  check: string;
  links?: Link[];
  comparisons?: Pair[];
};
export type Owner = {
  sample?: boolean;
  name: string;
  role: string;
  intro: string;
  about: string;
  email: string;
  resume?: string;
  links?: Link[];
  history?: { role: string; dates: string; note: string }[];
  work: Project[];
};

// Fictional example. The first project with a compatible pair can lead the replay.
// Remove every comparison to get a project-first poster without a race.
export const portfolio: Owner = {
  sample: true,
  name: "Amara Blake",
  role: "Android performance engineer",
  intro: "I build training tools for runners.",
  about:
    "I coach a small running group. My best usability test is a cold morning, a pair of gloves and eight athletes waiting for a start. I write Android software with those few seconds in mind.",
  email: "amara@example.org",
  history: [
    {
      dates: "2025 to present",
      role: "Independent Android engineer",
      note: "Building a meet recorder and import tools for workouts shared between coaches.",
    },
    {
      dates: "2023 to 2025",
      role: "Mobile developer",
      note: "Maintained a lap timer, wrote storage migrations and tested recovery on older phones.",
    },
  ],
  work: [
    {
      id: "split-log",
      name: "Split Log",
      tools: "Kotlin / SQLite",
      year: "2026",
      summary: "Importing 10,000 lap times.",
      role: "I built the importer and its recovery tests.",
      issue:
        "A coach needs to open a season of results before a meet. My first version committed every new lap separately. It repeated the work of closing a transaction thousands of times.",
      decision:
        "I grouped the writes into batches of 50. Each transaction records its last accepted row alongside the lap times. A restart begins at the next row.",
      cost: "A failed batch now replays as a unit. Readers may see older results until the transaction closes. Slow checkpoints can erase the advantage.",
      check:
        "My recovery test interrupts a batch, reopens the file and compares the row IDs with an uninterrupted import. The race illustrates transaction costs using a model. I still need device measurements to choose a batch size.",
      comparisons: [
        model(5, "Fast batch"),
        model(15, "Slow batch"),
        model(12.5, "Tie"),
      ],
    },
    {
      id: "starter",
      name: "Starter Gun",
      tools: "CameraX / Kotlin",
      year: "2025",
      summary: "A fair start without an audio cue.",
      role: "I owned the camera preview and start detection.",
      issue:
        "A coach was writing down the time of a flag drop by hand. The preview lagged behind the camera and the phone clock could change during a session.",
      decision:
        "I stored the camera frame timestamp beside the marked frame. The review tool steps through nearby frames to let a coach correct an early tap.",
      cost: "A low frame rate limits precision. I report the interval between frames and keep the previous selection available for comparison.",
      check:
        "I use a recording of a striped flag passing a white line to replay late taps. It is a training aid and cannot certify a competition start.",
    },
    {
      id: "lap-notes",
      name: "Lap Notes",
      tools: "Compose / Wear OS",
      year: "2024",
      summary: "Writing down a split with one hand.",
      role: "I designed the watch flow and wrote the queue between watch and phone.",
      issue:
        "Gloves and rain made typing notes on a watch impractical. Taking the watch out of Bluetooth range also lost a newly entered split.",
      decision:
        "The lower button saves a lap locally. A second tap assigns a short effort label. The phone acknowledges each entry by its watch ID.",
      cost: "The label set is small enough for a moving wrist, so a coach still needs the phone to add detail after a session.",
      check:
        "I replay a queue with duplicate messages after reconnecting. Reinstalling the watch app during an unsent session is still a risk.",
    },
  ],
};
