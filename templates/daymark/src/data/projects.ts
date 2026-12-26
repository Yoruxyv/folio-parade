export const projects = [
  {
    slug: "meadow",
    title: "Meadow",
    year: "2026",
    role: "Product design, research",
    platform: "iOS",
    summary: "Weekly goals let walkers take a rest day without losing progress.",
    image: "@meadow",
    status: "Pilot",
    alt: "",
    sections: [
      {
        heading: "What broke",
        text: "One missed walk erased an entire streak, even on a recovery day.",
      },
      {
        heading: "The decision",
        text: "I prototyped a weekly view with a flexible goal. We replaced the red missed-day state with a neutral pause, then tested that change with the walking group.",
      },
      {
        heading: "In the pilot",
        text: "Members could record rest days without losing the history of a walk. The pilot shipped with weekly distance and a reschedule action on the same screen.",
      },
    ],
  },
  {
    slug: "local",
    title: "Local Line",
    year: "2025",
    role: "Interaction design, prototyping",
    platform: "Mobile web",
    summary: "A saved ticket keeps the pass readable through tunnels.",
    image: "@local",
    status: "Pilot",
    alt: "",
    sections: [
      {
        heading: "What broke",
        text: "A ticket could disappear when the train lost signal inside a tunnel.",
      },
      {
        heading: "The decision",
        text: "I traced each connection state with two engineers. We pulled the valid ticket out of the account menu and gave it a saved timestamp and a high-contrast code.",
      },
      {
        heading: "In the pilot",
        text: "Riders can open the last validated pass in airplane mode. A stale pass stays legible but explicitly shows when it expired.",
      },
    ],
  },
];
