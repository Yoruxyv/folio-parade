import type { Owner } from './schema';
import { proof, railcut, late, palette } from './examples';

export const sparse: Owner = {
  name: 'Bo',
  role: 'Tools developer',
  bio: 'I maintain small command-line tools for the dispatch desk at a regional railway.',
  email: 'bo@example.com',
  ink: 'amber',
  projects: [{ ...railcut, title: 'Regional timetable reconciler', stack: undefined, year: undefined }],
};

export const dense: Owner = {
  name: 'María-José Watanabe / 渡辺まり',
  role: 'Design engineer',
  bio: 'I maintain a bilingual film listings service between Osaka and Montréal. I care about late screenings, train connections and the small details that get lost between scripts.',
  email: 'maria@example.com',
  ink: 'blue',
  experience: [
    { when: '2025 – now', work: 'Design engineer at Fourth Screen' },
    { when: '2021 – 2025', work: 'Web developer at Osaka Film Circle' },
    { when: '2019 – 2021', work: 'Programmer at Atelier Ligne' },
  ],
  projects: [
    { ...late, title: 'After Hours • 夜の上映' },
    { ...railcut, title: 'Regional-timetable-reconciliation-and-disruption-reporter' },
    { ...palette, title: 'Spectrum / 色見本' },
    { id: 'subtitles', title: '字幕チェッカー', role: 'Developer',
      contribution: 'I flag captions that overlap a reel change so editors can split them before export.',
      notes: 'I compare frame positions and include the caption itself in the warning. An editor can find a problem without knowing the reel number.' },
    { ...proof, title: 'Ink Shift' },
    { id: 'desk', title: 'Box-office toolkit', contribution: 'I replaced a nightly spreadsheet merge with a single export grouped by venue.',
      notes: 'I kept the venue identifier stable across language editions. A translated name no longer splits one cinema into two rows.' },
    { id: 'type', title: 'Deux langues', contribution: 'I built the long-title layouts for our bilingual festival program.',
      notes: 'I gave each title its own line-breaking rules and tested the pair at the width of an admission ticket.' },
  ],
};
