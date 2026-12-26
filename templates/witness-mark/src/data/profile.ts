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
  name: "Anika Roy",
  bio: "Mechanical engineer",
  email: "ar@roy.example",
  lang: "en",
  demo: true,
  contactUrl: "",
};
