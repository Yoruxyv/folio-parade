import type {Owner} from './types'

/** Optional editing examples. Their related links go to real reference material. */
export const examples: Record<string,Owner> = {
  '2': {
    name: 'Nao Arai', shop: 'Proof Press', occupation: 'Type researcher',
    sticker: 'star', fictional: true,
    bio: 'I document type on public buildings before the signs come down. My small digital archive starts at the corner bakery.',
    projects: [{
      name: '街の標本 — A field guide to the disappearing letters of a shopping street',
      id: 'street-type', role: 'Research & design', palette: 'rose',
      summary: 'A lettering archive that pairs handwritten shop signs with movable type.',
      note: 'I sorted character samples by street and material. I trace each letter by hand, keeping broken strokes where they belong. The full scans stay in the archive.',
      image: { file:'type.svg', display: true, derivative: false, alt: 'A blue letter specimen with the word Bakery at three weights.' },
      flyer: { publish: true, destination: 'https://www.w3.org/TR/jlreq/', label: 'Third-party reference · W3C typesetting' },
    }],
  },
  '3': {
    name: 'Eli Moss', shop: 'Field Tape', occupation: 'Audio programmer', sticker: 'moth',
    bio: 'I record the moving parts of everyday machines and write software for sound libraries. I keep a railway timetable in my mic bag.',
    credit: 'Audio engineering · accessible tools', fictional: true,
    projects: [{
      name:'Rotor', id:'rotor', palette:'butter',
      role:'Browser audio',
      summary:'An audio index for finding mechanical loops by ear or by keyboard.',
      note: 'The archive used to be one long recording. I indexed each event with its offset and gave each loop the same keyboard controls.',
      image: { file:'wave.svg', display:true, derivative:true, alt:'Three small waveforms with loop points and the titles Belt, Crank and Drive.' },
      flyer: { publish: true, destination:'https://webaudio.github.io/web-audio-api/', label:'Third-party reference · Web Audio' },
    }, {
      name:'Air Log', id:'air-log', role:'Field recording', palette:'hyacinth',
      summary:'A private set of location notes for microphones in windy places.',
      note:'The recorder stores one short text note per take. I keep the recordings and locations private until the people in each clip have agreed to an edit.',
      flyer: { publish:false, destination:'' },
    }],
  },
}
