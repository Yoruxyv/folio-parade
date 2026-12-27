// Keep IDs stable for shared links. The first service opens with no district selected.
export interface District { id: string; name: string; aliases?: string[] }
export interface Rule {
  status: "covered" | "ask" | "outside";
  note?: string;
}
export interface Service {
  id: string;
  name: string;
  detail?: string;
  bring?: string;
  icon?: "tyre" | "tool" | "gear" | "wheel";
  rules: Record<string, Rule | undefined>;
}

export const districts: District[] = [
  { id: "quay", name: "North Quay", aliases: ["Old Ferry"] },
  { id: "hill", name: "Beacon Hill" },
  { id: "marsh", name: "Saltmarsh" },
  { id: "point", name: "North Quay Point" },
];

export const services: Service[] = [
  {
    id: "puncture", name: "Puncture repair", icon: "tyre",
    detail: "Tube replacement and a tyre check",
    bring: "Tell us the wheel size on the tyre wall.",
    rules: {
      quay: { status: "covered", note: "The van visits the quay every weekday. Call for the next free slot." },
      hill: { status: "ask", note: "We visit the hill on our Thursday run. Call to check for space." },
      marsh: { status: "outside", note: "The van stops at the causeway. Ask us about a workshop drop-off." },
      // North Quay Point intentionally has no rule. It stays unknown.
    },
  },
  {
    id: "tune", name: "Bike tune-up", icon: "tool",
    detail: "Gears, brakes and a chain clean",
    bring: "Tell us how many bikes need a tune-up.",
    rules: {
      quay: { status: "covered", note: "We offer morning appointments on the quay. Call to choose a day." },
      hill: { status: "covered", note: "The van visits on Tuesdays and Thursdays. Call for a time." },
      marsh: { status: "ask", note: "We travel for group bookings of three bikes or more. Call to check dates." },
      point: { status: "outside", note: "The van cannot park at the Point. Call about meeting us on the quay." },
    },
  },
  {
    id: "drive", name: "Drivetrain repair", icon: "gear",
    detail: "Chain, cassette and cable swaps",
    bring: "Have the bike make and model handy.",
    rules: {
      quay: { status: "ask", note: "We need to check the parts shelf before we book a visit. Call with the model." },
      hill: { status: "covered", note: "We fit parts on the Thursday route. Call to confirm the parts and time." },
      marsh: { status: "outside", note: "We handle this job at the workshop for Saltmarsh residents." },
      point: { status: "ask", note: "We can meet by the ferry on some Fridays. Call to arrange access." },
    },
  },
  {
    id: "wheel", name: "Wheel rebuild", icon: "wheel",
    detail: "Collection, rebuild and return",
    bring: "Tell us which wheel and whether the rim is bent.",
    rules: {
      quay: { status: "ask", note: "Rebuilds take two visits. Call to arrange collection and return together." },
      hill: { status: "outside", note: "We make no wheel collections on the hill. Ask about a drop-off." },
      marsh: { status: "outside", note: "We make no wheel collections across the causeway. Ask about a drop-off." },
      point: { status: "covered", note: "We collect from the ferry office on Saturdays. Call to reserve a collection." },
    },
  },
];
