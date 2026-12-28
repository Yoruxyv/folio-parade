import type { Owner } from './schema';

// Optional replacement fixtures. They are selected at build time only.
export const firmware: Owner = {
  name: 'Jules Morel',
  role: 'Firmware developer',
  email: 'jules@example.com',
  plate: '#89c9fa',
  bio: 'I work on small controllers in noisy places. When I am away from my bench, I teach bicycle maintenance at a community workshop.',
  projects: [
    {
      id: 'pulse',
      title: 'Pulse Gate',
      intro: 'A single press on a foot pedal sent several start commands to a sewing machine.',
      component: 'Debouncer',
      rule: 'I wait for 12 consecutive high samples before forwarding a single press.',
      input: { from: 'Pedal switch', sample: '12 high samples' },
      output: { to: 'Motor controller', sample: 'START × 1' },
      constraint: 'The board polls once per millisecond. Mechanical contact bounce should never trigger a second restart.',
      evidence: 'bench / hold 12 ms → START × 1'
    }
  ]
};
export const community: Owner = {
  name: 'Jun Matsuda · 松田 潤',
  role: 'Open-source maintainer',
  email: 'jun@example.com',
  plate: '#efbabc',
  bio: 'I maintain accessible public transport tools with a volunteer group in Kobe. I also collect ticket stubs and photograph hand-lettered station signs.',
  projects: [
    {
      id: 'station-names',
      title: 'Multilingual station names · 駅名照合',
      shortTitle: '駅名照合',
      year: '2026',
      stack: 'Python',
      intro: 'The station name こうべ was turning into two stops. I traced the error to two ways of encoding the same sound.',
      component: 'Name normalizer',
      rule: 'I normalize each spelling to NFC before the lookup and retain the original text for display.',
      input: { from: 'Timetable import', sample: 'U+3078 + U+3099' },
      output: { to: 'Screen reader', sample: 'U+3079' },
      constraint: 'A combining mark takes an extra code point but should not produce a new station ID. Distinct names must stay distinct.',
      evidence: 'U+3053 U+3046 U+3078 U+3099 → U+3053 U+3046 U+3079',
      screenshot: { file: 'station.svg', alt: 'Normalization joins the last two code points of the Japanese label into one glyph.' },
      links: [{ title: 'Unicode normalization forms', href: 'https://www.unicode.org/reports/tr15/' }]
    },
    {
      id: 'freshness',
      title: 'Last train',
      year: '2025',
      stack: 'SQLite',
      plate: '#acc89b',
      intro: 'An accessible timetable must tell someone when the data has gone stale.',
      component: 'Age check',
      rule: 'I compare each update with the last valid timestamp and label old reports before announcing a departure.',
      input: { from: 'Station feed', sample: '20:03 · 20:20' },
      output: { to: 'Audio guide', sample: '運行情報を確認' },
      constraint: 'After fifteen minutes of silence we can no longer assume the last departure time is accurate.',
      evidence: 'age = 17 minutes → request an update'
    }
  ]
};
