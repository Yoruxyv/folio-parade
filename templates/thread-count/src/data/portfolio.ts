type Entry = {
  id: string;
  title: string;
  year: string;
  summary: string;
  built: string;
  cost: string;
  check: string;
  stack: string;
  url?: string;
};
type Portfolio = {
  name: string;
  role: string;
  email: string;
  intro: string;
  bio: string;
  github?: string;
  resume?: string;
  sample?: boolean;
  history?: { period: string; title: string; note: string }[];
  work: Entry[];
  order?: number[];
};

export const portfolio: Portfolio = {
  name: "Ruth Moss",
  role: "Data pipeline engineer",
  email: "ruth@example.org",
  intro:
    "I put sensor readings back in order. The loom shows what happens when twelve rows arrive out of sequence.",
  bio: "My first data set came from a loom. Each pass of the shuttle produced a row of dots. One misplaced row was easy to see. I still use cloth to explain the problems I find in streams of sensor readings.",
  sample: true,
  history: [
    {
      period: "2023 to present",
      title: "Pipeline engineer",
      note: "I design the handoff between factory sensors and the people interpreting them.",
    },
    {
      period: "2020 to 2023",
      title: "Textile technician",
      note: "I wrote my first pattern converter while sampling fabrics on a teaching loom.",
    },
  ],
  order: [0, 4, 9, 2, 7, 1, 10, 3, 8, 6, 5, 11],
  work: [
    {
      id: "bolt",
      title: "Bolt",
      year: "2026",
      summary: "Reassemble pattern strips delivered by independent readers.",
      built:
        "I assigned each strip a position before dispatch. The collector holds later strips until it has the next position. A bound on the buffer puts pressure back on the readers.",
      cost: "One slow reader can block a complete length of fabric. On a gap I stop that length for inspection.",
      check:
        "I feed the same twelve labeled pieces in different orders and compare every coordinate with a single-reader export. The woven example above uses those positions.",
      stack: "Rust / Arrow",
    },
    {
      id: "selvage",
      title: "Edge test",
      year: "2025",
      summary: "Find a cut thread before rolling up the sample.",
      built:
        "I track the expected width from the first valid row and emit a separate report for every short row. The input stays intact.",
      cost: "A short first row can bias the check. A declared width takes precedence when supplied.",
      check:
        "I kept a sample with a deliberate slit as a counterexample to the rule. The report lets a technician accept it.",
      stack: "Python / DuckDB",
    },
  ],
};
