export interface Profile {
  name: string;
  bio: string;
  email: string;
  lang: string;
  demo: boolean;
  contactUrl: string;
}
// Optional HTTPS contact page. Leave blank to use an email draft.
export const profile: Profile = {
  name: "Mina Vale",
  bio: "Garment studies",
  email: "atelier@minavale.example",
  lang: "en",
  demo: true,
  contactUrl: "",
};
