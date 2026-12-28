import type { Programme } from './schema'

export const profile: Programme = {
  title: 'Double Bill',
  author: 'Nao Mori',
  bio: 'I write tools for animators. When a friend asks what to play, I usually end up lending them a film as well.',
  sample: true,
  works: [
    {
      id: 'kite', title: 'Kite Days', medium: 'Game', verb: 'Play',
      creator: 'Tern Studio', length: '2 hours', face: 'bold',
      about: 'Your whole summer fits on one rooftop. Read the laundry lines to catch a gust, then steer a paper kite over the water towers. The last button on the controller lets go.'
    },
    {
      id: 'whale', title: 'Sky Whale', medium: 'Animated short', verb: 'Watch',
      creator: 'Aya Seki', length: '14 min', face: 'italic',
      about: 'On the first evening of summer, a whale swims through the city sky. The film follows it from balcony to balcony, collecting the things the children below have lost.'
    },
    {
      id: 'stem', title: 'Wild Type', medium: 'Game', verb: 'Play', creator: 'Lime Press', face: 'book',
      about: 'Print a field guide with the plants that keep turning up in the cracks of your courtyard. There is only enough ink for one copy.'
    },
    {
      id: 'moth', title: 'After Rain', medium: 'Anime', verb: 'Watch', creator: 'Kei Ina', length: '23 min', face: 'italic',
      about: 'An apprentice in a print shop has a single evening to redraw a lost botanical plate from memory.'
    },
    {
      id: 'beat', title: 'Backbeat', medium: 'Rhythm game', verb: 'Play', face: 'bold',
      about: 'You play the rests in a four-piece band. Release the key when you think the drummer will come back in.'
    },
    {
      id: 'cut', title: 'Room Tone', medium: 'Film', verb: 'Watch', face: 'book', length: '76 min',
      about: 'A sound recordist returns to an empty dance hall to capture the minute of quiet that she forgot to record on closing night.'
    }
  ],
  pairs: [
    {
      slug: 'let-go', from: 'kite', to: 'whale', motif: 'sky',
      reason: 'I spent all summer trying not to lose a kite in that game. Then I saw where the whale keeps them.',
      reverse: 'I wanted to stay on that rooftop after the credits. In Kite Days I could, right up until the streetlights came on.',
      spoiler: {label: 'The last shot', text: 'Look under the whale’s left fin. Each tiny patch of red is a kite, and one still has its string tied to a rooftop.'}
    },
    {
      slug: 'a-leaf-in-ink', from: 'stem', to: 'moth', motif: 'garden',
      reason: 'I smudged a leaf on my last clean sheet. The apprentice in After Rain makes the same mistake and draws a moth around it.',
      reverse: 'The film made me want to put down my stylus. Wild Type only lets you print once, so I had to mean every mark.'
    },
    {
      slug: 'count-four', from: 'beat', to: 'cut', motif: 'echo',
      reason: 'Backbeat taught me to count the gaps between drum hits. I caught myself doing it between the footsteps in Room Tone.',
      reverse: 'There’s a moment when you expect a floorboard to creak and it doesn’t. Backbeat gives you a button for that exact feeling.'
    }
  ]
}
