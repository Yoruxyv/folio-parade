import type { Programme } from './schema'

// Alternate complete owners. Neither needs the kite or whale.
export const reader: Programme = {
  title: 'Page to Screen', author: 'Ada Ruiz', sample: true,
  bio: 'The library and the cinema share a wall on my street. I keep this list for the walk between their front doors.',
  works: [
    { id: 'house', title: 'The Glass House', medium: 'Novel', verb: 'Read', creator: 'Leon Mora', length: '212 pages', face: 'book',
      about: 'Three sisters inherit a greenhouse and an envelope of seeds. Every chapter follows a different cutting from the same rose.' },
    { id: 'red', title: 'Red Hour', medium: 'Film', verb: 'Watch', creator: 'Lou Mei', length: '91 min', face: 'bold',
      about: 'Two sisters return to the nursery where their father worked. Every evening the camera holds still until the glass turns red.' },
    { id: 'tide', title: 'Water Marks', medium: 'Film', verb: 'Watch', face: 'italic',
      about: 'A family empties a house on the floodplain. A tide table on the kitchen wall will be the last thing to come down.' },
    { id: 'hush', title: 'All the Rooms We Left Unlocked', medium: 'Novella', verb: 'Read', face: 'book', length: '84 pages',
      about: 'A street remembers its old tenants by what each one forgot to take away.' }
  ],
  pairs: [
    { slug: 'behind-glass', from: 'house', to: 'red', motif: 'garden',
      reason: 'I dog-eared every page where the sisters prune the roses in silence. Red Hour gives that silence a whole afternoon.',
      reverse: 'You never see what the sisters bury in the film. Halfway through the novel I found myself digging in the same patch of soil.',
      spoiler: {label:'What’s in the envelope', text:'The oldest sister kept the empty packet. That is why the youngest recognises the handwriting.'} },
    { slug: 'keys', from: 'tide', to: 'hush', motif: 'fold',
      reason: 'A pale square on a kitchen wall made me miss the people in that house. This book is full of little absences like that.',
      reverse: 'The novella lists the things left behind. The film lets you stand in each bare room long enough to work out what used to hang there.' }
  ]
}

export const listener: Programme = {
  title: 'Side B', author: 'Robin Lee', sample: true,
  works: [
    {id:'salt', title:'Salt Index', medium:'Poetry book', verb:'Read',
     about:'A pocket book of poems written on the backs of old tide tables.'},
    {id:'loops', title:'Slow Loops', medium:'Album', verb:'Listen', length:'38 min',
     about:'Six pieces for a detuned piano, two tape machines and the sound of a beach at low tide.'}
  ],
  pairs: [
    {slug:'intervals', from:'salt', to:'loops',
     reason:'The poems leave half the page blank. On this record I could hear the piano pedal coming back up between notes.',
     reverse:'I kept reaching for the volume in the quiet parts. This little book made me lean in just as close.'}
  ]
}
