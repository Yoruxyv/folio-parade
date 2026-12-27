import type { Workshop } from "./types";

export const workshops: Workshop[] = [{
  id: "river",
  title: "Field recording",
  date: "Sat 20 Feb 2027",
  hours: "09:30 to 12:00 GMT",
  venue: "The Ferry Shed, Room 2",
  summary: "Bring back a minute of river sound. Check your kit before we walk to the water.",
  host: "Nora at the listening desk",
  help: "Come straight to the orange desk in Room 2. We can pair you with another recordist for the first walk.",
  checked: "12 Dec 2026",
  paths: [
    {
      id: "recorder", name: "Handheld recorder", icon: "recorder",
      route: "Bring your recorder, its memory card and a pair of headphones.",
      tasks: ["power","storage","take","phones"],
      alternative: "No recorder? Use a personal phone with its built-in voice recorder or ask to pair up.",
    },
    {
      id: "phone", name: "Personal phone", icon: "phone",
      route: "Use your phone’s built-in recorder. No new app or account is needed.",
      tasks: ["charge","memo","phones"],
      exempt: "Skip the memory card check. Your phone saves clips internally.",
      alternative: "No recording app? Come to the desk before the walk to arrange a partner.",
    },
    {
      id: "managed", name: "Work phone", icon: "locked",
      route: "Leave your work phone as it is. Use a school recorder with a partner.",
      tasks: ["partner","shared","phones"],
      exempt: "No app, phone permissions or personal memory card required.",
      alternative: "If all school kits are in use, join the listening group at the orange desk.",
    },
    {
      id: "other", name: "Other or no device", icon: "bag",
      route: "We cannot check this kit in advance. You can still take part.",
      tasks: [], blocked: true,
      alternative: "Meet Nora in Room 2 at 09:15. Bring a notebook. We’ll match you with a recording partner or a listening group.",
    },
  ],
  checks: {
    power: {
      title: "Check the battery",
      instruction: "Switch on the device you’ll use for the walk.",
      expect: "A full battery indicator or a fresh set of cells.",
      fallback: "Pack spare cells or charge your device before leaving.",
    },
    storage: {
      title: "Find room for a take",
      instruction: "Open the recorder’s remaining time display with the card in place.",
      expect: "At least 15 minutes of recording time left.",
      fallback: "Bring another card or ask for a partner. Keep existing recordings intact.",
    },
    take: {
      title: "Record ten seconds",
      instruction: "Record the sound of a page turning. Stop and play it back.",
      expect: "You can hear the page turn in the saved clip.",
      fallback: "If the clip is silent, bring the recorder to the listening desk for a check.",
    },
    charge: {
      title: "Charge your phone",
      instruction: "Check the battery on the phone you’ll record with.",
      expect: "A full charge before you leave for the workshop.",
      fallback: "Bring a power bank or ask to pair up at the orange desk.",
    },
    memo: {
      title: "Save a voice memo",
      instruction: "Record a page turn in the built-in app, then open the saved clip.",
      expect: "The new memo appears in the list and plays back.",
      fallback: "If recording is unavailable, pair up at the workshop.",
    },
    partner: {
      title: "Find your partner",
      instruction: "Ask at the orange desk for a paired school recorder.",
      expect: "You and your partner have the same kit number.",
      fallback: "If no kit is free, join the listening group instead.",
    },
    shared: {
      title: "Check the school kit",
      instruction: "Record a ten-second test together and play it back.",
      expect: "Both of you can hear the saved sound.",
      fallback: "Take the kit number to Nora at the desk.",
    },
    phones: {
      title: "Pack headphones",
      instruction: "Put your headphones and any adapter in your bag.",
      expect: "You have both the earpieces and their connector.",
      fallback: "Listen with the group at the desk if the connector does not fit.",
      optional: true,
    },
  },
}];
