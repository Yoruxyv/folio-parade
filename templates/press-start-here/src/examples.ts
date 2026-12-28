import type { Game } from './schema'

export const puzzle: Game = {
  sample: true,
  title: 'Box Up',
  studio: '김하린',
  press: 'harin@example.com',
  kitUrl: 'https://example.com/box-up/',
  genre: 'Puzzle',
  summary: 'Push three parcels into the marked bays. You can’t pull them back.',
  status: "Free download",
  platforms: ["Linux"],
  uses: [], files: [],
  style: "block",
  headline: "One push too far.",
  about: "Face a parcel and move into it to shove it forward. Leave a gap behind every box you’ll need to move again. Undo the last push or restart the room at any time.",
  studioBio: "I’m Harin. I made the first room with coins and a paper napkin on my lunch break.",
  mediaLabel: "Puzzle preview",
  shots: [{file:"cargo.png",title:"The loading bay",alt:"Three parcels, three green bays and a blue arrow on a square warehouse floor.",caption:"Start with the lone box at the bottom. Stand above it and push it down one square to make a path."}],
}

export const ecology: Game = {
  sample: true,
  title: 'A Field Guide to the Reeds of the Eastern Sound',
  studio: 'Ombre & Sève',
  press: 'revue-et-documentation@ombre-et-seve.example',
  kitUrl: 'https://ombre-et-seve.example/jeux/guide-des-roseaux-du-detroit-oriental/',
  genre: 'Exploration',
  summary: 'Paddle the marsh at sunrise. Sketch the plants growing along each channel, then return at high tide to check which reeds have disappeared.',
  status: 'Released',
  platforms: ['macOS', 'Windows', 'Linux'],
  publisher: 'Maison du Jonc',
  style: 'paper',
  price: 'US$12',
  headline: 'Read the tide.',
  about: 'Each visit lasts one tide. Make a pencil map as you paddle. High water opens channels that were impassable at dawn, and closes others on the way back.',
  studioBio: 'Ombre & Sève is a two-person studio. We make slow games from field notes, pencil drawings and the sounds of places we visit.',
  mediaLabel: 'Field studies',
  stores: [{name:'Explore atmospheric games on itch.io', url:'https://itch.io/games/tag-atmospheric', preview:true}],
  shots: [
    {file:'reed.png',title:'First light',alt:'A marker buoy between two banks of reeds at sunrise.',caption:'Find the survey buoy before the sun clears the ridge. Mark its position against the hills.'},
    {file:'inlet.webp',title:'The inlet',alt:'A white egret between dark reeds near a watchtower at high water.',caption:'Follow the egret into the flooded inlet. Compare the waterline on the tower with the one in your sketch.'},
    {file:'dusk.webp',title:'The last crossing',alt:'A crescent moon above the channel and a pair of lit windows reflected on the water.',caption:'Return by the light in the keeper’s window. Your pencil map becomes the first page of tomorrow’s field guide.'},
  ],
  credits: [
    { role: 'Environment art', by: 'Joëlle Blanc' },
    { role: 'Ecology & research', by: '蔡瑋庭' },
  ],
  uses: [
    { id: 'editorial', label: 'Editorial', terms: 'Articles may show this study with the credit below. Caption it as concept art.' },
    { id: 'ads', label: 'Advertising', terms: 'Get written permission from the publisher for paid placements.' },
  ],
  files: [
    { file: 'reed.png', title: 'Marsh study', alt: 'Reeds frame an orange sunrise on the eastern marsh. A survey buoy marks a channel.', credit: 'Concept art by Joëlle Blanc © Ombre & Sève', uses: ['editorial'] },
  ],
  byRequest: ['field recordings'],
}
