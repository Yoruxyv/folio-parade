export interface Run {
  slug: string;
  label: string;
  condition: string;
  observation: string;
  conditionId?: string;
  method?: string;
  instrument?: string;
  reading?: string;
  unit?: string;
  metric?: string;
  photo?: { file: string; alt: string; caption: string };
}
export interface Trial {
  slug: string;
  title: string;
  role: string;
  part: string;
  question: string;
  method: string;
  runs: Run[];
  domain?: [number, number];
  change?: string;
  uncertainty: string;
  next?: string;
}
export const trials: Trial[] = [
  {
    slug: "idler",
    title: "Idler mount",
    role: "Fixture design & test planning",
    part: "Bearing support",
    question: "Can the mount stay within 0.25 mm under load?",
    method:
      "Clamp the base. Set the indicator on the top edge at the red line. Zero it, apply an axial load at the centre of the bearing and read after five seconds.",
    runs: [
      {
        slug: "a",
        label: "First build",
        condition: "20 N at bore centre",
        conditionId: "axial-20",
        reading: "0.46",
        unit: "mm",
        metric: "Axial deflection",
        instrument: "Dial indicator, 0.01 mm",
        method: "Static push, fixed base",
        observation: "The unsupported top edge moved beyond the 0.25 mm limit.",
        photo: {
          file: "bare.webp",
          alt: "A plain upright aluminium bearing mount bolted to a dark base. Red centre mark above the blue flange.",
          caption: "A / Unsupported upright",
        },
      },
      {
        slug: "b",
        label: "Ribbed build",
        condition: "20 N at bore centre",
        conditionId: "axial-20",
        reading: "0.17",
        unit: "mm",
        metric: "Axial deflection",
        instrument: "Dial indicator, 0.01 mm",
        method: "Static push, fixed base",
        observation: "The edge moved less with two side ribs fitted.",
        photo: {
          file: "rib.webp",
          alt: "The same mount with two triangular webs linking the upright to its foot.",
          caption: "B / Twin side ribs",
        },
      },
    ],
    domain: [0, 0.6],
    change: "Added two triangular ribs between the foot and the upright.",
    uncertainty: "One reading per build. Fixture flex is still included.",
    next: "Repeat with a gauge on the base.",
  },
];
