import type { Owner } from './schema';
import { readScan } from './examples/clock';
import { planBays } from './examples/buffer';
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
      title: 'Bay Planner',
      year: '2024',
      stack: 'TypeScript',
      plate: '#7bdbea',
      intro: 'A handheld fits 200 labels. Which bays can a loader visit before picking up another device?',
      component: 'Batch planner',
      rule: 'I keep bays in walking order and start a fresh device before the next bay would exceed capacity.',
      input: { from: 'Bay counts', sample: '90 + 80 + 60' },
      output: { to: 'Device loads', sample: planBays([90, 80, 60], 200) },
      constraint: 'Packing by size saves space but sends people back across the yard. I chose one walk. A bay over the limit needs a smaller pick list first.',
      evidence: [[90,80,60],[120,80],[201]].map(bays => bays.join(' + ') + ' labels → ' + planBays(bays,200)).join('\n'),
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
