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
      "I wrote an append-only spool with a receipt counter. I cut power mid-batch on the bench. On restart, the spool replayed only the unconfirmed readings, in order.",
    source: "",
    demo: "",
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
      "I grouped events by causal links and marked gaps explicitly. Our on-call team used the timeline to trace retries back to the original job.",
    source: "",
    demo: "",
  },
];
