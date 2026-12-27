export interface Offer {
  id: string
  name: string
  included: string[]
  excluded: string[]
  client: string[]
  revisions: string
  question?: string
  // One optional single-choice issue about material supplied by the client.
  input?: { label: string; choices: { id: string; name: string; response: string }[] }
  extras?: { id: string; name: string; question: string }[]
}

// First offer and first input choice are defaults. Optional requests start clear.
export const offers: Offer[] = [
  {
    id: 'one-page',
    name: 'One-page website',
    included: [
      'A custom layout for up to five sections on one scrolling page.',
      'Responsive build with a contact link and a handover call.',
      'Launch on your existing hosting account.',
    ],
    excluded: ['Additional pages, a blog and ongoing updates.', 'Copywriting, photography and hosting fees.'],
    client: ['Your logo, approved images and access to the domain and hosting account.'],
    revisions: 'One round of layout changes from a single set of comments before we build.',
    question: 'When does the site need to go live?',
    input: {
      label: 'Who has the copy?',
      choices: [
        {id: 'undecided', name: 'Still deciding', response: 'Copy owner to be agreed. Final text is due before layout begins.'},
        {id: 'client', name: 'I have the copy', response: 'You supply final text for each section in one editable document before layout begins.'},
        {id: 'writer', name: 'I need a writer', response: 'You need a writer. Who will commission the text and approve it before layout begins? Writing stays outside this offer.'},
      ],
    },
    extras: [
      {id: 'blog',name: 'A blog',question: 'Who will write the first post and maintain the blog after launch?'},
      {id: 'photos',name: 'New photography',question: 'Which products need a shoot and who will arrange usage rights?'},
      {id: 'language',name: 'A second language',question: 'Who will translate each section and check both versions on screen?'},
    ],
  },
  {
    id: 'shop',
    name: 'Shop setup',
    included: [
      'A storefront using one existing theme on your chosen platform.',
      'Up to ten products with one image and one variant each.',
      'A test order and an hour of staff training.',
    ],
    excluded: ['Platform subscriptions and transaction fees.', 'Custom checkout logic and stock synchronisation.'],
    client: ['An active store account, final prices, descriptions and product images.', 'Approved shipping rates and a returns policy.'],
    revisions: 'Two rounds of storefront styling changes before product entry.',
    question: 'Who will process the first live order?',
    extras: [
      {id: 'stock', name: 'Stock integration', question: 'Which system holds the stock count and how often does it change?'},
      {id: 'variants', name: 'Product variants', question: 'How many sizes and colour options does each item have?'},
    ],
  },
  {
    id: 'review',
    name: 'Site review',
    included: ['A review of three public pages on phone and desktop.', 'A written list of fixes in priority order and a 30-minute call.'],
    excluded: ['Code changes, redesign and retesting.'],
    client: ['Three public links and one task you want visitors to complete.'],
    revisions: 'One pass to correct factual errors in the report within seven days of delivery.',
  },
]
