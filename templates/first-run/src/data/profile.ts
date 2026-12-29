import type { State } from './examples';

export interface Profile {
  start?: State;
  name: string;
  headline: string;
  summary: string;
  demo?: boolean;
  docs?: string; // Optional full HTTPS reference
}

export const profile: Profile = {
  name: 'Rowmark',
  headline: 'Catch duplicate CSV headers.',
  summary: 'Two columns called “net”? Run Rowmark from the command line to find both positions before you import the file.',
  start: 'duplicate',
  demo: true,
};
