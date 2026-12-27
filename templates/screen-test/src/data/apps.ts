import type { App } from "./types";
import windowShot from "../screens/window.webp";
import packShot from "../screens/pack.webp";
import offlineShot from "../screens/offline.webp";
import golden from "../screens/window-scene.webp";
import dusk from "../screens/pack-scene.webp";
import violet from "../screens/offline-scene.webp";

export const apps: App[] = [
  {
    id: "fellray",
    name: "Fellray",
    platform: "iOS  /  SwiftUI",
    summary: "Plan a golden hour shoot and find the sun, even miles beyond cell service.",
    scope: "I built the iOS timeline, offline storage and compass. My teammates designed the interface and supplied the solar calculations.",
    accent: "#ffb283",
    features: [
      {
        id: "field-plan",
        title: "Offline shoot planner",
        steps: [
          {
            id: "window",
            title: "Find the light",
            action: "Moving the time ruler to 7:42 pm reveals the sun’s bearing at Ember Lake, 16 minutes before sunset.",
            contribution: "I mapped each tick to the lake’s local time so the plan stays put when the phone changes time zones.",
            capture: {
              file: windowShot,
              alt: "Ember Lake at golden hour. The time ruler selects 7:42 pm, sunset is at 7:58 and the bearing is 288°.",
              round: true,
            },
            scene: golden,
          },
          {
            id: "pack",
            title: "Save the plan",
            action: "One tap saves the west shore map and that evening’s sun positions on the phone.",
            contribution: "I check both files before marking the plan saved. If a transfer stops, the previous plan stays available.",
            capture: {
              file: packShot,
              alt: "Saved offline confirmation with the west shore map and the golden hour window from 7:14 to 7:58 pm.",
              round: true,
            },
            scene: dusk,
          },
          {
            id: "offline",
            title: "Line up the shot",
            action: "At the lake, the compass opens without a signal. At 7:42 pm it points the photographer to 288°.",
            contribution: "I matched the saved bearing to true north and smoothed the sensor readings so the pointer holds steady.",
            capture: {
              file: offlineShot,
              alt: "Offline compass aligned with the sun at 288° west-northwest. The local clock reads 7:42 pm.",
              round: true,
            },
            scene: violet,
          },
        ],
      },
    ],
  },
];
