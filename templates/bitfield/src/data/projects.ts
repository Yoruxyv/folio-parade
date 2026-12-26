export const projects = [
  {
    title: "Relaybox",
    example: "receipt-queue",
    stack: "Rust · SQLite",
    year: "2026",
    summary: "A disk-backed queue for field sensors.",
    problem:
      "Flood gauges lose signal in the valley. A reboot used to cost us the readings waiting in memory.",
    outcome:
      "I wrote an append-only spool and a receipt counter. A bench test that cut power halfway through a batch replayed the outstanding samples, with the original order intact.",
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
