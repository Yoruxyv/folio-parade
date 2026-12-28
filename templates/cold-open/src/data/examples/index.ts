import type { Project } from '../schema';
import { reconcile } from './rail';
import rail from './rail.ts?raw';
import ink from './ink.ts?raw';
import shows from './shows.ts?raw';
import contrast from './contrast.ts?raw';

export const plan = 'A12 08:40\nC04 08:55\nK27 09:00\nN19 09:25\nR60 09:26';
export const update = 'C04 08:55\nA12 08:45\nK27 09:00\nR60 09:26\nT01 09:30';

export const proof: Project = {
  id: 'ink-shift',
  title: 'Ink Shift',
  role: 'Design & development',
  year: '2026',
  contribution: 'I built a two-ink proofing tool so printmakers can test a color swap before burning a screen.',
  stack: ['SVG', 'TypeScript', 'CSS'],
  problem: 'Our print co-op kept redrawing previews whenever we ran out of an ink. The original drawing had thousands of dots. Recoloring every one by hand was out of the question.',
  notes: 'I separated paper, dark ink and spot ink into three variables. Each halftone pulls from one of those layers. The original paths stay in place while the palette changes. This preview shows flat inks. It cannot predict absorption or the exact color of a physical print.',
  image: { file: 'art/horn.svg', alt: 'A screen-printed megaphone with stippled shadows, a lightning bolt and a coiled cord.' },
  example: 'ink',
  source: ink,
  links: [{ label: 'SVG specification on GitHub', url: 'https://github.com/w3c/svgwg' }],
};

export const railcut: Project = {
  id: 'railcut',
  title: 'Railcut',
  role: 'CLI developer',
  year: '2025',
  contribution: 'I wrote a timetable diff that catches retimed trains even when the rows arrive in a different order.',
  problem: 'The station bulletin comes from a different system than the morning plan. A change in row order used to look like a dozen rescheduled trains.',
  notes: 'I indexed each departure by its service code and rejected duplicates before comparing times. The report keeps the original order and puts additions last. It assumes one service per code on the same day.',
  stack: ['Node.js', 'TypeScript'],
  output: reconcile(plan, update),
  example: 'rail',
  source: rail,
};

export const late: Project = {
  id: 'after-hours',
  title: 'After Hours',
  role: 'Interface developer',
  year: '2025',
  contribution: 'I built a film calendar that checks which credits roll in time to catch the last train home.',
  problem: 'A late screening looks fine in a cinema listing until you add the running time and the walk to the station.',
  notes: 'I subtract fifteen minutes for the walk and mark each film with the time left to spare. Films that run too late stay visible, so the viewer can still plan a ride. The example covers a single evening before midnight.',
  image: { file: 'art/after-hours.webp', alt: 'An evening film program with the last train at 23:00 and three films ending in time.' },
  stack: ['TypeScript', 'CSS Grid'],
  source: shows,
  example: 'shows',
};

export const palette: Project = {
  id: 'spectrum',
  title: 'Spectrum',
  role: 'Tool designer',
  year: '2024',
  contribution: 'I made a color checker that tests text against its background as you edit either ink.',
  problem: 'A pair of bright colors can look distinct on a swatch board and still make a caption difficult to read.',
  notes: 'I convert sRGB channels to linear light before calculating relative luminance. The AA result uses the unrounded ratio for normal-sized text. The sample is deliberately editable, so it can show combinations that fail.',
  image: { file: 'art/spectrum.webp', alt: 'An indigo and yellow type specimen next to a live AA contrast result.' },
  stack: ['TypeScript', 'WCAG 2.2'],
  example: 'contrast',
  source: contrast,
  links: [{ label: 'WCAG contrast definition', url: 'https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio' }],
};
