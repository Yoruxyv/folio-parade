export const palettes = {
  vermilion: { wall: '#ff4f29', ink: '#ef4022', key: '#cdff3c', tint: '#bed7ff' },
  lagoon: { wall: '#21cbb5', ink: '#00a590', key: '#ffb5d4', tint: '#fff28f' },
  hyacinth: { wall: '#b4a3ff', ink: '#7e58ed', key: '#fede3a', tint: '#93f8e6' },
  butter: { wall: '#ffcd37', ink: '#ed9921', key: '#73e9ff', tint: '#ffcae6' },
  rose: { wall: '#ff92ae', ink: '#ec477e', key: '#d9f960', tint: '#ffe287' },
} satisfies Record<string, {wall: string; ink: string; key: string; tint: string}>

export interface Piece {
  /** Unique, lowercase URL slug. Keep stable after publishing. */
  id: string
  name: string
  /** Override the short name on the physical key and poster. Defaults to the project name. */
  key?: string
  role: string
  summary: string
  note: string
  palette: keyof typeof palettes
  site?: string
  source?: string
  /** File directly inside src/stock. Omit for a text-only project. */
  image?: { file: string; alt: string; display: boolean; derivative: boolean }
  excerpt?: string
  /** Omit the entire block for a public preview with no export controls. */
  flyer?: {
    /** Only a valid public HTTPS destination and explicit permission enable export. */
    publish: boolean
    destination: string
    label?: string
    /** Optional abbreviated headline. The full name stays in the credits. */
    headline?: string
    /** Optional permission to include the first sample line in a text-only print. */
    includeCommand?: boolean
  }
}
export interface Owner {
  name: string
  occupation: string
  bio: string
  contact?: string
  links?: {label: string; url: string}[]
  credit?: string
  shop: string
  sticker: 'gear' | 'star' | 'moth'
  fictional?: boolean
  projects: [Piece, ...Piece[]]
}
