export interface Session {
  id: string
  title: string
  speaker: string
  start: string
  end: string
  abstract?: string
  resources?: { kind: string; href: string }[]
  note?: string
}

export interface Edition {
  id: string
  number: string
  title: string
  venue: string
  zone: string
  status: 'upcoming' | 'completed' | 'cancelled' | 'postponed'
  note?: string
  directions?: string
  registration?: { url: string; closes: string }
  sessions: Session[]
}

// The first edition opens at the homepage. Leave published IDs in place.
// Use local times with explicit offsets. Give each talk its actual end date.
export const events: Edition[] = [
  {
    id: 'overnight',
    number: '18',
    title: 'The web after dark',
    venue: 'Press Hall, Bandung',
    zone: 'Asia/Jakarta',
    status: 'upcoming',
    note: 'Free entry. Come for one talk or stay past midnight.',
    directions: 'Use the step-free entrance on the courtyard side. Doors open at 22:00. Bring headphones for the sound demo. The quiet room is opposite the stage.',
    sessions: [
      {
        id: 'night-mode',
        title: 'When the screen goes dark',
        speaker: 'Rani Prabasari',
        start: '2027-03-26T22:30:00+07:00',
        end: '2027-03-26T23:10:00+07:00',
        abstract: 'Rani switches a maps app between day and night on a moving bus. Follow the trail from a blinding first paint to a colour scheme that holds through a reload.',
      },
      {
        id: 'silence',
        title: 'A browser full of sound',
        speaker: 'Dimas Wicaksa',
        start: '2027-03-26T23:30:00+07:00',
        end: '2027-03-27T00:05:00+07:00',
        abstract: 'Hear a rainstorm assembled in a browser tab. Dimas turns a field recording into a sampler, then walks through a keyboard-only performance.',
      },
      {
        id: 'midnight',
        title: 'Whose Friday is it?',
        speaker: 'Tari Kusmanto',
        start: '2027-03-27T00:15:00+07:00',
        end: '2027-03-27T00:45:00+07:00',
        abstract: 'A midnight release lands on two different days. Tari uses three clocks and one event invitation to show what a date picker loses when it strips the time zone.',
      },
    ],
  },
  {
    id: 'off-grid',
    number: '17',
    title: 'Off the grid',
    status: 'completed',
    venue: 'Press Hall, Bandung',
    zone: 'Asia/Jakarta',
    note: 'Two talks on building for patchy connections. We kept the slides and a short transcript.',
    sessions: [
      {
        id: 'tunnels',
        title: 'A train ride through the cache',
        speaker: 'Laras Suryadi',
        start: '2026-12-11T19:00:00+07:00',
        end: '2026-12-11T19:35:00+07:00',
        abstract: 'What happens to a saved ticket when the next station is underground? Laras walks through one trip with a disappearing signal.',
        resources: [{kind: 'Slides', href: 'assets/tunnels.txt'}],
        note: 'No recording was made.',
      },
      {
        id: 'reconnect',
        title: 'The second send',
        speaker: 'Ari Ranum',
        start: '2026-12-11T19:50:00+07:00',
        end: '2026-12-11T20:00:00+07:00',
        resources: [{kind: 'Transcript', href: 'assets/second-send.txt'}],
        note: 'Lightning talk excerpt.',
      },
    ],
  },
  {
    id: 'letterforms',
    number: '16',
    title: 'Fluid type',
    status: 'postponed',
    note: 'The venue is under repair. The times below are the original plan. We’ll post a new date here when the hall reopens.',
    venue: 'The Print Loft, Bandung',
    zone: 'Asia/Jakarta',
    sessions: [
      {id: 'variable', title: 'The weight of a sentence', speaker: 'Sari Nuranti', start: '2026-11-20T20:00:00+07:00', end: '2026-11-20T20:40:00+07:00'},
    ],
  },
  {
    id: 'little-tools',
    number: '15',
    title: 'Little tools',
    status: 'completed',
    venue: 'Press Hall, Bandung',
    zone: 'Asia/Jakarta',
    sessions: [
      {id: 'bus', title: 'A timetable in a text file', speaker: 'Dewi Sulani', start: '2026-10-16T21:00:00+07:00', end: '2026-10-16T21:30:00+07:00', note: 'Slides are awaiting speaker approval.'},
    ],
  },
  {
    id: 'paper',
    number: '14',
    title: 'Paper trails',
    status: 'cancelled',
    venue: 'Studio Dua, Bandung',
    zone: 'Asia/Jakarta',
    note: 'The print studio lost power and the workshop was cancelled. The original programme remains here for reference.',
    sessions: [
      {id: 'ink', title: 'Printing from a pocket browser', speaker: 'Raka Guntara', start: '2026-09-18T19:00:00+07:00', end: '2026-09-18T20:15:00+07:00'},
    ],
  },
]
