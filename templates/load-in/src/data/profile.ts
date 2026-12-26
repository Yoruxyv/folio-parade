export interface Profile {
  name: string;
  bio: string;
  email: string;
  lang: string;
  demo: boolean;
  contactUrl: string;
  city: string;
  art: string;
  stamp: string;
  season: string;
}
// Optional HTTPS contact page. Leave blank to use an email draft.
export const profile: Profile = {
  name: "OFF BEAT",
  bio: "Small-group jazz",
  email: "shows@offbeat.example",
  lang: "en",
  demo: true,
  contactUrl: "",
  city: "Rotterdam, NL",
  art: "bass.svg",
  stamp: "OB",
  season: "2026",
};
