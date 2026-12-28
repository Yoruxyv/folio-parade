// Each horizontal guide is a panel row. This check assumes separate rows.
type Panel = { label: string; x: number; y: number };

function order(panels: Panel[], direction: "ltr" | "rtl") {
  const sign = direction === "ltr" ? 1 : -1;
  return [...panels]
    .sort((a, b) => a.y - b.y || sign * (a.x - b.x))
    .map(panel => panel.label);
}

// The editor exported the third panel before the second one.
const sample: Panel[] = [
  { label: "A", x: 20, y: 20 },
  { label: "C", x: 476, y: 20 },
  { label: "B", x: 256, y: 20 },
  { label: "D", x: 20, y: 196 },
  { label: "E", x: 356, y: 196 },
];

export const proof = [
  "From editor    " + sample.map(p => p.label).join(" → "),
  "Left to right  " + order(sample, "ltr").join(" → "),
  "Right to left  " + order(sample, "rtl").join(" → "),
].join("\n");
