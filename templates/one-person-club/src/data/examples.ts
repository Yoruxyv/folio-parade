import type { Owner } from "../club";

// Optional examples for previewing a change of owner. Only the selected one builds.
export const examples: Record<string, Owner> = {
  "2": {
    name: "Sol Fraser",
    role: "Sound artist & developer",
    room: "Low Tide Radio",
    email: "sol@example.com",
    fold: "gold",
    bio: "I collect the sounds between ferry departures. When I’m not out with the recorder I write small tools for radio producers.",
    clubs: [
      { id: "tapes", name: "Field tapes", light: "sunset", props: "sound", cloth: "stripe", fabric: "#ab5240" },
      { id: "letters", name: "Mail club", light: "rain", props: "letters", cloth: "plain", fabric: "#5a807a" },
    ],
    works: [
      {
        id: "buoy",
        title: "Buoy 17",
        detail: "A tape diary from the harbour wall.",
        role: "Recording & editing",
        image: { file: "tape.svg", alt: "Three yellow peaks on a red and apricot waveform." },
        notes: [
          "Three bells, a passing ferry, then the long slap of water against concrete.",
          "Dad sent me this recording on a postcard. The last sound is him folding the deck chair.",
        ],
        story:
          "The paper postcard has a short link into a sound diary. Each tape entry has a transcript with the time of every event, so a listener can revisit an exact moment.",
        tools: ["Reaper", "Web Audio"],
      },
    ],
  },
  "3": {
    name: "Hana Min",
    role: "Botanist & illustrator",
    room: "The Moss Library",
    email: "hana@example.com",
    fold: "leaf",
    bio: "I make field guides with the people who use them. My current one is for the volunteers looking after the hospital garden.",
    clubs: [
      { id: "plants", name: "Field study", light: "rain", props: "botany", cloth: "flower", fabric: "#647546" },
      {
        id: "drawing",
        name: "Sketchbook",
        light: "morning",
        props: "drawing",
        cloth: "check",
        fabric: "#b46443",
      },
    ],
    works: [
      {
        id: "press",
        title: "A small herbarium",
        role: "Field research & illustration",
        detail: "An illustrated guide to the seedlings in our yard.",
        image: {
          file: "press.svg",
          alt: "Pressed leaves in three shades of green, fixed to a cream page with two little pieces of tape.",
        },
        notes: [
          "Leaf shape can get you surprisingly far. Check which way the stem bends under the lowest leaf.",
          "I counted the veins with my pencil. When the photograph blurred, I still had the drawing.",
        ],
        story:
          "The first key needed seven different measurements. We found we could start with just the shape of a leaf and whether the leaves appeared in pairs. The field guide folds into a coat pocket.",
      },
    ],
  },
  "4": {
    name: "Nico Vega",
    role: "Systems programmer",
    room: "Bench Club",
    email: "nico@example.com",
    fold: "ink",
    clubs: [
      { id: "bench", name: "Hardware", light: "evening", props: "drawing", cloth: "plain", fabric: "#74405a" },
      { id: "radio", name: "Radio", light: "sunset", props: "sound", cloth: "stripe", fabric: "#385269" },
    ],
    works: [
      {
        id: "beacon",
        title: "Pocket Relay · 海辺の無線局",
        role: "Firmware",
        detail: "A field diagnostic for a portable radio.",
        sample: "$ relay listen\n3 packets\n1 retry  ·  OK",
        notes: [
          "A retry is worth showing even when the message gets through. A loose cable can hide behind a green light.",
          "The first packet came from the pier. I could still see my brother waving on the other side.",
        ],
        story:
          "This test mode reports which transmission was retried so I can find intermittent faults without a scope. It runs on the same board as the radio.",
      },
    ],
  },
};
