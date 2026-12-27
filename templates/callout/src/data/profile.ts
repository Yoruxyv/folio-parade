export interface Profile {
  name: string;
  trade: string;
  town: string;
  phone: string;
  hours: string;
  question?: string;
  note?: string;
  wheel?: boolean;
  example?: boolean;
  lang?: string;
}

export const profile: Profile = {
  name: "Quick Spoke",
  trade: "Mobile cycle repairs",
  town: "Havers Bay",
  phone: "01632 960 417",
  hours: "Mon–Sat · 8am to 6pm",
  question: "Can we come to you?",
  note: "Our van needs a level place to park beside the bike. Let us know about any access restrictions when you call.",
  wheel: true,
  example: true,
};
