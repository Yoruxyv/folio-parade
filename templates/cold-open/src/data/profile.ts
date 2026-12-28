import type { Owner } from './schema';
import { proof, railcut, late, palette } from './examples';

// Replace each sample in projects with your own record. See README for a minimal edit.
export const profile: Owner = {
  name: 'Rin Vega',
  role: 'Creative developer',
  email: 'rin@example.com',
  bio: 'I make browser tools for print shops, cinemas and the people who stay late to close them. On Fridays I run the ink table at a neighborhood print co-op in Bristol.',
  experience: [
    { when: '2024 – now', work: 'Independent developer in Bristol' },
    { when: '2021 – 2024', work: 'Frontend engineer at Eastbank Editions' },
  ],
  projects: [proof, railcut, late, palette],
};
