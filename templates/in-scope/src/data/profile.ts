export interface Profile {
  name: string
  description: string
  email: string
  work?: {
    name: string
    outcome: string
    role?: string
    story: string
    steps?: string[]
    href?: string
  }
  notes?: boolean
}

// Fictional studio. Replace the mailbox and case study before publishing.
// Remove work and notes entirely for a smaller brief.
export const profile: Profile = {
  name: 'Fold & Field',
  description: 'An independent web design studio for small businesses.',
  email: 'studio@foldfield.example',
  work: {
    name: 'Ink Shed',
    role: 'We designed the class list and built the calendar',
    outcome: 'A print workshop calendar on one page',
    story: 'Ink Shed used to publish each class as a separate poster. We gave the studio a single page with a dated list, a materials note for each class and a direct link to its existing booking service. Staff can change the class list without redrawing a poster.',
    steps: ['Pick a class date', 'Check what to bring', 'Open the booking page'],
  },
  notes: true,
}
