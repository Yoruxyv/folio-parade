export const projects = [
  {
    title: "Relaybox",
    example: "receipt-queue",
    stack: "Rust · SQLite",
    year: "2026",
    summary: "I built a disk queue that replays readings in order after a power cut.",
    problem:
      "The gauges buffered unsent readings in memory. One reboot could wipe out a morning of measurements.",
    outcome:
      "I wrote an append-only spool and tracked the last confirmed row. The fixed six-reading illustration shows where playback resumes after an interruption.",
    source: "", // Public code repository. Leave blank to hide the link.
    demo: "", // Working site or app. Leave blank for a private build.
  },
  {
    title: "Index garden",
    stack: "Go · PostgreSQL",
    year: "2025",
    summary: "A repeatable lab for query plans.",
    problem: "A query that ran well on our laptops took the wrong index on the larger staging database.",
    outcome:
      "I wrote a seeded fixture generator and a plan comparison tool. A reviewer can now see which row distribution flips the plan before approving a migration.",
    source: "",
    demo: "",
  },
  {
    title: "Flight log",
    stack: "Python · OpenTelemetry",
    year: "2024",
    summary: "An incident timeline for small teams.",
    problem: "Events from separate workers landed out of order and made the first failure hard to find.",
    outcome:
      "I grouped events by parent span, then hid a parent in my test file. Its children stay visible under an unknown origin. I cannot recover a missing timestamp.",
    source: "",
    demo: "",
  },
];
