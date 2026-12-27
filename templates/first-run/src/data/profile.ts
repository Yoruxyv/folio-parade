export interface Profile {
  name: string;
  headline: string;
  summary: string;
  demo?: boolean;
  docs?: string; // Optional full HTTPS reference
}

export const profile: Profile = {
  name: 'Rowmark',
  headline: 'Catch duplicate CSV headers.',
  summary: 'A small command-line tool that checks column names before you import a file.',
  demo: true,
};
