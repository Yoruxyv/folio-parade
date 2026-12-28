import type { Owner } from './schema';
import { readScan } from './examples/clock';
import { receive } from './examples/buffer';
import { sharedLines } from './examples/route';
import clockSource from './examples/clock.ts?raw';
import bufferSource from './examples/buffer.ts?raw';
import routeSource from './examples/route.ts?raw';

// Illustrative build-time evidence. You can replace each expression with plain text.
export const profile: Owner = {
  name: 'Mira Patel',
  role: 'Systems engineer',
  email: 'mira@example.com',
  plate: '#eafa24',
  bio: 'I build the software between hand scanners, rail depots and the people planning the next shift. Away from the loading bay I restore pocket radios in Bristol.',
  experience: [
    { dates: '2023 – present', position: 'Systems engineer, Ember Freight' },
    { dates: '2020 – 2023', position: 'Backend developer, Onward Rail' }
  ],
  projects: [
    {
      id: 'clock',
      title: 'Depot Clock',
      year: '2025',
      stack: 'TypeScript',
      intro: 'When the clocks go back, a parcel can pass the same scanner at 01:30 twice. Which scan came first?',
      component: 'Time parser',
      rule: 'I wrote the parser that rejects a repeated hour unless the scanner supplies its UTC offset.',
      input: { from: 'Scanner team', sample: '01:30 · London' },
      output: { to: 'Scheduling service', sample: readScan('01:30') },
      constraint: 'The old devices only sent local time. On 26 October in London, the clock reached 01:30 once in summer time and again in winter time. Guessing would move a scan by a full hour.',
      evidence: [
        '26 Oct 2025 · London',
        '01:30          → ' + readScan('01:30'),
        '01:30 +01:00   → ' + readScan('01:30', '+01:00'),
        '01:30 +00:00   → ' + readScan('01:30', '+00:00')
      ].join('\n'),
      source: clockSource
    },
    {
      id: 'buffer',
      title: 'Cargo Buffer',
      year: '2024',
      stack: 'TypeScript',
      plate: '#7bdbea',
      intro: 'A damaged aerial turned one delivery into three. The depot needed to accept retries without adding more parcels.',
      component: 'Retry guard',
      rule: 'I compare each sequence number with the last saved receipt before allowing a new write.',
      input: { from: 'Scanner queue', sample: 'packet 42 · ack 42' },
      output: { to: 'Stock ledger', sample: receive(42, 42) },
      constraint: 'A packet can arrive again after a lost acknowledgment. Skipping an earlier packet would also lose a delivery. My check deals with each case before the ledger is touched.',
      evidence: [42, 43, 44].map(seq => 'packet ' + seq + ' · ack 42 → ' + receive(seq,42)).join('\n'),
      source: bufferSource
    },
    {
      id: 'route',
      title: 'Line Finder',
      year: '2023',
      stack: 'TypeScript',
      plate: '#ffb76f',
      intro: 'A dispatch map needed a fast way to find every direct rail line shared by two stations.',
      component: 'Line matcher',
      rule: 'I built a matcher that returns the common line names in a stable order for the map.',
      input: { from: 'Station index', sample: 'Harbour + West' },
      output: { to: 'Dispatch map', sample: sharedLines(['R4', 'C3'],['C3', 'N1']).join(', ') },
      constraint: 'The station index returns each stop independently, in timetable order. A delay should never shuffle the map legend. Only direct lines qualify.',
      evidence: 'Harbour [R4, C3] ∩ West [C3, N1] → ' + sharedLines(['R4', 'C3'],['C3', 'N1']).join(', '),
      source: routeSource
    }
  ]
};
