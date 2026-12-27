export interface Profile {
  name: string;
  bio: string;
  example?: boolean;
  unlinked?: string; // Optional publishable summary without links or status
  website?: { title: string; url: string };
}

export const profile: Profile = {
  name: 'Mara Bell',
  bio: 'I edit interface copy, translate timetables and contribute small fixes to open source software.',
  example: true,
};
