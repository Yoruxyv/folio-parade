export const projects = [
  {
    slug: "meadow",
    title: "Meadow",
    year: "2026",
    role: "Product design, research",
    platform: "iOS",
    summary: "Walkers can take a rest day and keep their progress.",
    image: "@meadow",
    status: "Pilot",
    alt: "",
    sections: [
      {
        heading: "What broke",
        text: "One missed walk erased an entire streak, even on a recovery day. The same red mark appeared whether someone had planned a break or forgotten a walk.",
      },
      {
        heading: "The decision",
        text: "I replaced daily streaks with a weekly goal. I tested a rest button with the walking group and kept the weekly count on the same screen.",
      },
      {
        heading: "In the pilot",
        text: "If someone tapped Rest today after three walks, the count stayed at three of four. The pilot tracked completed walks and left members to choose the days.",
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
        text: "A ticket could disappear when the train lost signal in a tunnel. The app asked the server to validate the pass every time a rider opened it.",
      },
      {
        heading: "The decision",
        text: "I put the last validated pass on the phone. Two engineers and I traced the connection states and put the saved time at the top of the ticket.",
      },
      {
        heading: "In the pilot",
        text: "Riders can open the last validated pass in airplane mode. A stale pass stays legible but explicitly shows when it expired.",
      },
    ],
  },
];
