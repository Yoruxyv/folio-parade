// Keep collection guidance outside the independently installable starters.
export const demoNotes: Record<string, string> = {
  looseleaf: "Printing uses the résumé on this page. Replace the sample activities, contact links and projects before sharing it.",
  daymark: "The cases describe fictional decisions. Replace the sample screens and results with work you have permission to publish.",
  bitfield: "The model illustrates each decision. It does not run a service or collect live metrics.",
  noctilume: "The included sketches run in the browser. Adding an original interactive experiment requires its own code.",
  northfall: "Detail views use the supplied files. Provide larger originals for closer inspection and clear the image rights.",
  sill: "Pair a drawing with a photograph of the same space. Turn off the separate courtyard study with showModel: false in the profile.",
  "jam-parade": "An enquiry opens the visitor’s email app. You handle prices, availability and orders.",
  "second-edition": "The stories are local examples. Edit and rebuild the site to publish the next issue.",
  estuary: "Citations use the supplied records. Verify authors, publication dates, DOIs and destinations before sharing.",
  overprint: "Each application is a finished image. Bring your own mockups and credit the collaborators.",
  counterform: "Live proofs use bundled fonts. Check web embedding rights before substituting a commercial face.",
  switchback: "The paths and revisions illustrate a level. The portfolio does not run the game.",
  footfall: "Playback demonstrates supplied audio cues. Game triggers are documented examples.",
  dailies: "The reel and shot credits are samples. Clear the footage and verify the breakdown with collaborators.",
  "witness-mark": "Measurements come from saved trials. No instruments are connected to the page.",
  selvedge: "Detail views use your photographs or drawings. The garment pages do not take orders.",
  "half-past": "Service times, prices and availability come from the menu files. Reservations and payment need a separate service.",
  gutter: "Pages and transcripts are published together. Supply your own reading order, artwork and text.",
  trestle: "The plan compares supplied dimensions. An enquiry still needs a fit check and a confirmed price.",
  "load-in": "The lineup and technical sheets are samples. A booking still needs confirmation from the performer.",
  upstream: "The timeline uses hand-edited records. Link public evidence, credit each role and update release status yourself.",
  "right-build": "The downloads are text samples. Add real release destinations and replace the fictional profile before enabling indexing.",
  callout: "Coverage follows your published routes. Preparing an enquiry does not send it or reserve a visit.",
  "first-run": "The terminal shows recorded output. The two downloadable Node scripts can reproduce the examples locally on small, simple CSV files.",
  sidecar: "The example journal builds a real RSS feed. Set your public URL, including its subfolder, before sharing it.",
  "in-scope": "The visitor can print a discussion draft. Prices, availability and acceptance still need your confirmation.",
  "screen-test": "The walkthrough uses supplied screenshots. Visitors can inspect a sequence without installing or running an app.",
  aftertalk: "Calendar files save a copy of the published schedule. Update sessions and materials by hand. Registration is separate.",
  cutaway: "Each result and source passage is recorded. The site cannot process a visitor’s document.",
  "bench-check": "Participants mark their own observations. The page cannot inspect devices or register attendance. Remove the demo flag with the sample content.",
  "cold-open": "The four interactive examples belong to the sample projects. Leave out the example field when you replace them. A screenshot or text output works on its own.",
  "pocket-borough": "The street doubles as a project index. Shops can share a design. Every project also has a permanent page you can send directly.",
  "last-train-home": "The coast is an illustration. The example tide chart contains fictional values. You can leave out the personal interest and notes entirely.",
  "parting-line": "The joint illustrates a software handoff. The examples run at build time. Selecting Evidence reveals the recorded result, without contacting a service.",
  "copy-night": "Downloadable flyers are PNGs made during the build. Even a proof without a Save button is public. Leave confidential project material out of the site.",
  "press-start-here": "This game landing page uses fictional stills. Its wishlist lives in the visitor’s browser. Link your actual store or download when the game is available.",
  "double-bill": "These cross-media recommendations use fictional works. The About panels open short summaries. You can add real links and publish a single pair without an archive.",
  "visiting-hours": "The postmark uses your initials. The optional site button gives visitors HTML they can copy. Replace the sample domain before sharing it.",
  "low-water": "Lower the water to compare a retired project with its successor. The project pages can preserve old addresses within the site. Redirects from a previous domain need separate hosting rules.",
  "one-person-club": "The print stays on the easel as the room changes. The chart and recorder are illustrations. Visitors can read the notes without switching scenes.",
  "murmur": "The bird formation plays once without recording project visits. The three field tools are fictional.",
  "hand-to-hand": "The people, patch and review are fictional. Use names and public evidence only with permission.",
  "two-ways-to-say-it": "Both examples use English. The sign illustrates different component behavior in a fictional interface.",
  "photo-finish": "The race uses synthetic observations. It makes no claim about the speed of a real application.",
  "breathing-room": "Each match comes from the skills listed on the fictional projects. Selecting more verbs narrows the results.",
  "fold-distance": "The dated notes are fictional. Reopen the folded years to see where an older decision still makes sense.",
  "penumbra": "Turn the brass to see receipts, a keyhole and a key. The local example reuses one order ID for two sequential calls on fictional data.",
  "thread-count": "This is a fixed sequence of twelve sample rows. It illustrates reordering without a live data stream.",
  "key-travel": "The keycaps are navigation controls. The fictional case studies include checks you can repeat with a keyboard.",
  "field-glass": "The illustrated butterfly is a study image. Its labels explain the viewer mechanics without making biological claims.",
};

// Desktop captures of edited starter data. Only Screen Test and Press Start
// Here supply custom images. The other examples use text and the bundled art.
export const examples: Partial<Record<string, string>> = {
  bitfield: "A help desk checks library accounts for duplicate cards. The student replaced the project text, removed the outage simulation and kept the built-in knot.",
  trestle: "An 80 × 25 cm shoe rack with one finish. With no image or extension, the dimensions alone give the customer a plan view.",
  "right-build": "Shift Export has a single Linux release. One upstream link replaces the sample installers. The drive illustration comes with the template.",
  "screen-test": "A volunteer check-in tool with one step. A single form screenshot replaces the landscape artwork. The template supplies the striped backdrop.",
  "parting-line": "A library scanner sends the same receipt twice. The label changes from Scanner to Ledger across the supplied joint. One line of evidence replaces the source listing.",
  "copy-night": "A library loan audit in the lagoon palette. The terminal shows an excerpt instead of a screenshot. The built-in press sets the project title on the flyer.",
  "press-start-here": "After closing time uses the paper style. One still of a text adventure takes the place of the entire illustrated racing scene.",
  "one-person-club": "Saturday returns uses a single reading club and a line of sample text on the easel. The illustrated room comes with the template.",
};

// Most starters separate the profile and the work. These keep both in one file.
export const singleFile: Partial<Record<string, { directory: string; credits: string }>> = {
  "cold-open": { directory: "src/data", credits: "ARTWORK.md" },
  "pocket-borough": { directory: "src", credits: "ASSETS.md" },
  "last-train-home": { directory: "src", credits: "ASSETS.md" },
  "parting-line": { directory: "src/data", credits: "src/art-source/README.md" },
  "copy-night": { directory: "src/data", credits: "src/ARTWORK.md" },
  "press-start-here": { directory: "src", credits: "ARTWORK.md" },
  "double-bill": { directory: "src", credits: "ARTWORK.md" },
  "visiting-hours": { directory: "src", credits: "ARTWORK.md" },
  "low-water": { directory: "src", credits: "ASSETS.md" },
  "one-person-club": { directory: "src/data", credits: "public/assets/ORIGINS.md" },
  "murmur": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "hand-to-hand": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "two-ways-to-say-it": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "photo-finish": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "breathing-room": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "fold-distance": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "penumbra": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "thread-count": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "key-travel": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
  "field-glass": {
    "directory": "src/data",
    "credits": "ASSETS.md"
  },
};

// Keep the comparison about the visitor’s next decision, even across categories.
export const comparisons: Record<string, Record<string, string>> = {
  looseleaf: { "visiting-hours": "If visitors only need an introduction and your links, give them a one-page calling card." },
  daymark: { "screen-test": "Walk through one feature screen by screen when the interaction itself is the evidence." },
  bitfield: {
    upstream: "Show exactly which part of a shared change you wrote, reviewed or translated.",
    "cold-open": "Give each build its own poster and case page when you have a screenshot, output or code to share.",
  },
  noctilume: { "pocket-borough": "Show several small tools in a walkable index when you have examples to read instead of live sketches." },
  northfall: { sill: "Pair a photograph of a space with the drawing that explains it." },
  sill: { northfall: "Let readers study detail across a sequence of photographs when the images are the work." },
  "jam-parade": { "one-person-club": "Give one print two readings when a personal story matters as much as the commission." },
  "second-edition": { "double-bill": "For a short personal recommendation, connect two works in a sentence and let readers start with either one." },
  estuary: { "second-edition": "Publish full essays in a reading view when visitors should stay with the text." },
  overprint: { "copy-night": "Let visitors take away a printable flyer with a link to the project." },
  counterform: { overprint: "Use finished photographs and mockups when the identity extends beyond the typeface." },
  switchback: { footfall: "Let players hear how the sound of an action changes with the ground underfoot." },
  footfall: { switchback: "Map the route and explain a change to the level when movement is the subject." },
  dailies: { gutter: "Publish a storyboard as a sequence of stills with transcripts and direct page links." },
  "witness-mark": { "bench-check": "Give participants checks to run on their own equipment before a class." },
  selvedge: { northfall: "Show an editorial shoot as a photographic sequence when readers need the full frames." },
  "half-past": { callout: "For a business that travels to customers, check the job against their district." },
  gutter: { dailies: "Show a finished reel with credits tied to individual shots on a timeline." },
  trestle: { sill: "Explain the whole interior with a photograph and plan when the room is the project." },
  "load-in": { "in-scope": "If each engagement needs a custom brief, separate agreed work from new requests." },
  upstream: {
    bitfield: "Take a single build apart and explain how you tested a technical decision.",
    "parting-line": "Isolate a rule you own between two systems when one input and result explain the contribution.",
  },
  "right-build": {
    sidecar: "Publish the engineering notes and corrections behind successive releases.",
    "press-start-here": "Introduce a game with a sequence of stills and direct players to its store page.",
  },
  callout: { "half-past": "For customers coming to you, show the right menu and hours for each location." },
  "first-run": {
    cutaway: "Let readers check a recorded result against the exact passage that supports it.",
    "low-water": "Point readers of a retired tool’s documentation toward a supported successor.",
  },
  sidecar: {
    "right-build": "Help readers choose a compatible download for their system and processor.",
    "last-train-home": "Connect a project with a personal interest when you want a homepage without a journal to maintain.",
  },
  "in-scope": { "load-in": "Offer a choice of performing lineups with a running time and a stage sheet for each." },
  "screen-test": { daymark: "Explain why you changed a flow, what you tried and what you still need to test." },
  aftertalk: { "bench-check": "Prepare workshop participants with a different checklist for each kind of equipment." },
  cutaway: { "first-run": "Teach a command by showing a failing input, its exit code and a working correction." },
  "bench-check": { aftertalk: "Publish a timetable, calendar files and past talks when the programme comes first." },
  "cold-open": {
    overprint: "Show a visual identity in use across two finished applications.",
    "copy-night": "Give each software release a flyer that visitors can save or print.",
    bitfield: "Lead with the constraint, decision and test when the engineering argument needs more space.",
  },
  "pocket-borough": {
    switchback: "Walk readers through a single designed route, its playtest and your changes.",
    noctilume: "Let visitors try a working sketch beside its instructions.",
  },
  "last-train-home": {
    northfall: "Build a full photographic sequence if the pictures need room for close inspection.",
    "one-person-club": "Show two sides of a single piece by changing the scene around it.",
    sidecar: "Document changes over time with dated notes and an RSS feed.",
  },
  "parting-line": {
    bitfield: "Explain a whole build when a single handoff would leave out the main decisions.",
    upstream: "Credit a collaboration across dated reviews, patches and releases.",
    "witness-mark": "Compare physical measurements across test runs when the hardware itself is your work.",
  },
  "copy-night": {
    overprint: "Keep the original colors and compare two applications of a brand.",
    "load-in": "If the release is a performance, offer recordings and a stage sheet for each bookable lineup.",
  },
  "press-start-here": {
    "right-build": "Guide users through system and processor choices when you distribute several installers.",
    "screen-test": "Explain your contribution to a particular interaction one screen at a time.",
    dailies: "Show a trailer as a reel with credits tied to each shot.",
  },
  "double-bill": {
    "second-edition": "Publish full-length criticism with adjustable type and a permanent page for each essay.",
    sidecar: "Connect project notes across time when readers need to follow an evolving release.",
    gutter: "Publish the actual comic pages in reading order if you have the rights to share them.",
  },
  "visiting-hours": {
    "pocket-borough": "Turn a group of project links into a street of separate case pages.",
    "half-past": "If you run a café, give visitors current opening hours, addresses and menus.",
    counterform: "Invite visitors to try a typeface on a printed sign or receipt.",
  },
  "low-water": {
    sidecar: "Keep a dated engineering journal for readers following a migration in progress.",
    upstream: "Show who contributed to a shared release and link to the public record.",
    estuary: "Catalogue research papers with checked citations, abstracts and publisher links.",
  },
  "one-person-club": {
    "jam-parade": "Organize many illustrations into categories and invite commissions for individual pieces.",
    sidecar: "Follow the making of a project through successive notes, corrections and releases.",
  },
  "murmur": {
    "noctilume": "Choose Noctilume to publish a playable sketch for each project.",
    "breathing-room": "Compress a type poster to find projects that share skills."
  },
  "hand-to-hand": {
    "upstream": "Choose Upstream to list contributions across several repositories.",
    "two-ways-to-say-it": "Turn a shop sign to explain two meanings of one word."
  },
  "two-ways-to-say-it": {
    "counterform": "Choose Counterform to let readers try different typefaces and words.",
    "key-travel": "Use a working keyboard to visit accessibility cases."
  },
  "photo-finish": {
    "witness-mark": "Choose Witness Mark to describe a physical test and its uncertainty.",
    "thread-count": "Reorder woven strips to explain late data."
  },
  "breathing-room": {
    "daymark": "Choose Daymark to walk through a single product design decision.",
    "murmur": "Lead from a living sunset into engineering field notes."
  },
  "fold-distance": {
    "low-water": "Choose Low Water to explain a retirement and migration path.",
    "penumbra": "Turn two receipts into a key and inspect the retry."
  },
  "penumbra": {
    "bitfield": "Choose Bitfield to describe a design choice through a model.",
    "fold-distance": "Fold an engineering timeline to compare decisions."
  },
  "thread-count": {
    "selvedge": "Choose Selvedge to show how you actually constructed a garment.",
    "photo-finish": "Race two implementations on one clock."
  },
  "key-travel": {
    "screen-test": "Choose Screen Test to walk through the screens of a mobile app.",
    "field-glass": "Inspect annotated details through a movable lens."
  },
  "field-glass": {
    "northfall": "Choose Northfall to present a series of photographs with a zoom viewer.",
    "hand-to-hand": "Pass a patch between author and reviewer."
  },
};
