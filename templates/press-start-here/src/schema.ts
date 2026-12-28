export interface Game {
  title: string
  studio: string
  press: string
  /** Full public landing page directory address, for the source printed below each still. */
  kitUrl: string
  summary: string
  genre: string
  status: "Coming soon" | "Wishlist available" | "Demo available" | "Early access" | "Released" | "Free download"
  price?: string
  date?: string
  style: "velocity" | "block" | "paper"
  headline: string
  about: string
  requirements?: string
  trailer?: string
  studioBio?: string
  community?: { name: string; url: string }
  artwork?: { background: string; subject?: string; title?: string; alt: string }
  shots: { file: string; alt: string; title: string; caption: string }[]
  mediaLabel: string
  platforms: string[]
  stores?: { name: string; url: string; platforms?: string; preview?: boolean }[]
  /** Optional alternative to a store, e.g. a reviewer build by request. */
  request?: string
  publisher?: string
  credits?: { role: string; by: string }[]
  /** Define the permitted uses in plain words, including any conditions. */
  uses: { id: string; label: string; terms: string }[]
  /** Public, cleared images only. The first is the opening image. */
  files: {
    file: string
    title: string
    alt: string
    credit: string
    uses: string[]
  }[]
  /** File name of an optional transparent logo from the public files above. */
  wordmark?: string
  /** Optional matching fin motif for the racing example. */
  racing?: boolean
  /** Names only. Never include the private files in the starter. */
  byRequest?: string[]
  sample?: boolean
}
