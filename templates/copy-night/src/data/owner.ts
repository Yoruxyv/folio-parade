import type {Owner} from './types'

export const owner: Owner = {
  name: 'Ravi Ito',
  occupation: 'Creative developer',
  shop: 'Copy Night',
  sticker: 'gear',
  bio: 'I build small tools for the hours after work. When the streets are dry I take a board out to the river and test the maps I make.',
  credit: 'Frontend engineering · interaction design · illustration',
  fictional: true,
  projects: [
    {
      id: 'night-shift', name: 'Night Shift',
      role: 'Design & code', palette: 'vermilion',
      summary: 'A pocket map of skate spots with lights that stay on after dark.',
      note: 'I drew a night palette for the streets, then built a tile cache so the map would keep working under the railway. Each spot has a lighting note. A missing value stays unknown instead of being marked unsafe.',
      image: { file: 'map.svg', display: true, derivative: true, alt: 'A luminous skate route across a blue river, ending at the floodlit South Bank plaza.' },
      // Remove flyer for a public preview without a download. Only enable export with permission.
      flyer: { publish: true, label: 'Third-party guide · OSM lighting', destination: 'https://wiki.openstreetmap.org/wiki/Key:lit' },
    },
    {
      id: 'offcut', name: 'Offcut',
      role: 'Tool development', palette: 'lagoon',
      summary: 'A command-line stencil cutter for turning photos into printable plates.',
      note: 'One source file goes in. Two matching transparencies come out. I wrote the threshold pass and a registration layer so friends could line up their prints on a light box.',
      excerpt: '$ offcut rail.png --inks 2\n\n  + rail.black.png\n  + rail.teal.png\n\n  Ready for tracing.',
      flyer: { publish: true, includeCommand: true, label: 'Third-party reference · MDN Canvas API', destination: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API' },
    },
    {
      id: 'sora', name: 'Sora Dial',
      role: 'Mobile interface', palette: 'hyacinth',
      summary: 'A rain forecast for choosing the dry hour to ride home.',
      note: 'I kept just one hand on this dial. Moving it across the afternoon gives a rider the hour, the chance of rain and a plain-language suggestion. A separate list has the same numbers.',
      image: { file: 'rain.svg', display: true, derivative: true, alt: 'A peach sun on a violet clock dial with a dry interval between two rain bands.' },
      flyer: { publish: true, label: 'Third-party reference · Open-Meteo API', destination: 'https://open-meteo.com/en/docs' },
    },
  ]
}
