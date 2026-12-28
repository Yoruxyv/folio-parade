/** All sample data is public. Never put a private draft or key in a profile. */
export interface Work {
  id: string
  title: string
  medium: string
  creator?: string
  length?: string
  /** Verb used above the suggested work, for example "Read" or "Play". */
  verb?: string
  /** The owner's synopsis. Omit it for a link-only recommendation. */
  about?: string
  link?: { url: string; label: string }
  face?: 'bold' | 'book' | 'italic'
  lang?: string
}
export type Motif = 'sky' | 'garden' | 'echo' | 'fold'
export interface Pair {
  slug: string
  from: string
  to: string
  reason: string
  /** Optional return observation. Use true to reuse a deliberately two-way sentence. */
  reverse?: string | true
  spoiler?: { label: string; text: string }
  motif?: Motif
  /** Replace the central illustration with a licensed photo from src/art. */
  picture?: { file: string; alt: string; credit: string }
}
export interface Programme {
  title: string
  author: string
  bio?: string
  contact?: { label: string; url: string }
  language?: string
  /** HTTPS site directory, including any deployment subdirectory. */
  home?: string
  sample?: boolean
  archive?: boolean
  works: Work[]
  /** First pair is the home page. */
  pairs: Pair[]
}
