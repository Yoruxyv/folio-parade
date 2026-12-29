export const profile = {
  lang: "en",
  showModel: true, // Set false to open the first build directly without the interactive sculpture.
  name: "Eli Navarro",
  role: "Systems engineer",
  email: "eli@example.com",
  location: "Based in Porto, PT",
  bio: "I write software for river stations. A flood gauge can spend hours without a signal.",
  experience: [
    {
      position: "Platform engineer / Tide Station",
      description:
        "Designing the telemetry path from river stations to our operations room. I maintain the Rust collector and the incident playbook.",
      dates: "2023 – Present",
    },
    {
      position: "Backend developer / Dovetail Lab",
      description: "Built Go services for municipal mapping tools and ran the database review group.",
      dates: "2020 – 2023",
    },
  ],
};
