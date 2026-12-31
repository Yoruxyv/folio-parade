// Exercise each starter with one owner's data. Only src/data and public/assets change.
import { writeFileSync, copyFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

export const name = "Alexandria Putri Wijayakusuma";
export const paperURL = "https://example.org/papers/rain";
export const status = "Awaiting the next round of testing.";
export const openSentence = "I missed the last bus by a minute.";
export const cases = {
  switchback: [
    "levels", {}, {
      slug: "station", title: "Last train", role: "Layout", map: undefined,
      objective: "Take a bicycle from the ticket hall to platform two.",
      stops: [
        {
          slug: "hall", place: "Ticket hall", observedBy: "Solo walkthrough",
          observation: "The timetable hid the lift sign.",
          change: "I moved the timetable to the back wall.",
        },
        {
          slug: "lift", place: "Service lift", observedBy: "Scale check",
          observation: "The rear wheel caught on the bin.",
          change: "I recessed the bin.", result: "The paper bicycle clears the corner.",
        },
      ],
    },
  ],
  footfall: [
    "cues", {}, {
      slug: "open", action: "Open", role: "Door timing notes",
      variants: [{
        slug: "handle", label: "Door handle", file: "absent.mp3",
        description: "A soft click, then a hinge sound.", rule: "A locked door plays the click alone.",
        credit: "Written cue only",
      }],
    },
  ],
  selvedge: [
    "looks", {}, {
      slug: "drape", title: "Bias cut", collection: "Silk studies",
      maker: "Madame Elise", material: "Silk", role: "Construction study",
      hero: { file: "fold.webp", alt: "Red folds edged in dark trim" },
      credit: "The Metropolitan Museum of Art · C.I.69.14.5a–c", reference: undefined,
      features: [{
        slug: "trim", name: "Binding", method: "Test a flexible binding on a curved edge.",
        reason: "A stiff tape distorts the curve.",
      }],
    },
  ],
  "half-past": ["menus", {lang:"id-ID"}, {
    id: "medan", title: "Medan", directions: undefined, opening: "Daily 08.00 to 16.00",
    currency: "IDR", locale: "id-ID", address: "Medan, Indonesia",
    services: [{id:"day",tone:"day",label:"All day",greeting:"Halo Medan",hours:"08.00 to 16.00",reviewed:"2026-12-21",
      photo:{file:"absent.jpg",alt:"Toast",caption:"Breakfast"},sections:[{title:"Morning favourites",dishes:[
        {title:"Sourdough with roast tomatoes, local herbs and whipped butter on the side",price:27000}
      ]}]}]
  }],
  counterform: ["families", { business:{
    locale:"fr-FR",currency:"EUR",
    sign:{left:"Pains",right:"Douceurs",tagline:"Boulangerie du quartier",place:"Saint-Étienne"},
    menu:{heading:"Petit déjeuner",edition:"Juin",subtitle:"Le choix de la maison"},
    items:[
      {name:"Tartine à la crème de noisettes et fleur de sel",price:6.1,receipt:"Tartine"},
      {name:"Chocolat à l’ancienne",price:4.2,receipt:"Chocolat"}
    ],
    receipt:{address:["82 rue des Tisserands","42000 Saint-Étienne"],reference:"Sur place",time:"09:41",total:"À payer",thanks:"À bientôt !"}
  }}, {
    title:"Young Serif",slug:"letters",axis:undefined,weight:400,coverage:undefined,
    font:"young-serif.woff2",terms:"young-serif-OFL.txt",designer:"Young Serif Project Authors",sample:"Médan"
  }],
  trestle: ["pieces", {}, {
    title:"Balai Bench",id:"balai",image:undefined,material:"Ash",
    variants:[{id:"small",title:"Compact",unit:"mm",length:900,depth:330,height:410,finishes:[{id:"wax",name:"Wax"}]}]
  }],
  looseleaf: [
    "projects",
    { initials: "AP", showStar: false, campus: [], skills: "TypeScript, SQL and Git" },
    {
      title: "Borrowing equipment from the robotics club",
      description:
        "I built a checkout log for our club. A database constraint stops two members booking the same board at once.",
      source: "https://example.org/club",
    },
  ],
  bitfield: [
    "projects",
    { experience: [], location: "Medan, Indonesia" },
    {
      example: "",
      title: "Retrying failed invoice uploads on unreliable connections",
      stack: "Go · SQLite",
      summary: "A local queue for a field team.",
      problem: "A connection failure after upload could leave two copies of the same invoice.",
      outcome:
        "Each retry now carries the original receipt ID. I tested by disconnecting the client before it received confirmation.",
    },
  ],
  daymark: [
    "projects",
    {
      showFlower: false,
      heading: "I design tools for",
      emphasis: "local",
      ending: "businesses",
      about: [],
    },
    {
      title: "Fixing delivery instructions in a shared household",
      slug: "delivery",
      summary: status,
      status: "Prototype",
      image: "",
      sections: [
        {
          heading: "Problem",
          text: "Four people share one address, but the entrance depends on who is home.",
        },
        { heading: "Decision", text: "We moved the delivery note from the account to the order." },
      ],
    },
  ],
  estuary: [
    "papers",
    {
      field: "Hydrology",
      location: "Medan",
      institution: "Water research group",
      question: "What follows",
      emphasis: "the first rain?",
      illustration: { image: "missing.webp", alt: "" },
      showTide: false,
      fieldwork: null,
    },
    {
      title: "Water quality after the first heavy rain in three urban streams",
      authors: "A. P. Wijayakusuma and K. Lim",
      abstract: "After the first rain we revisited three sites to compare changes in water clarity.",
      venue: "Urban Streams Working Papers",
      slug: "first-rain",
      finding: "",
      url: paperURL,
    },
  ],
  "jam-parade": [
    "artworks",
    {
      showMascot: false,
      showAwning: false,
      intro: "Illustration for libraries and small publishers.",
      booking: "Available for book covers and posters.",
    },
    {
      title: "Reading together at the public library",
      medium: "Two-colour risograph / A3",
      brief: "A family reading afternoon, announced on a poster that folds down to a bookmark.",
      image: "",
    },
  ],
  northfall: [
    "frames",
    { location: "Medan, ID", booking: "Available for location work across Sumatra." },
    {
      title: "Last ferry before the afternoon rain",
      place: "Lake Toba",
      subject: "50%",
      note: "Shot from the pier.",
      image: "gone.webp",
    },
  ],
  sill: [
    "spaces",
    { showModel: false, city: "Medan", booking: "I work with local builders on small renovations." },
    {
      title: "Two rooms above a family-owned bakery",
      type: "Adaptation",
      area: "",
      location: "Medan, Indonesia",
      description:
        "A stair along the street wall lets the family reach the flat while the shop is closed.",
      image: "",
    },
  ],
  overprint: [
    "projects",
    { location: "Medan, ID", availability: "Open for lettering and identity projects." },
    {
      title: "An identity for the neighbourhood repair café",
      service: "Identity, lettering",
      description: "I drew a stencil the volunteers can use on aprons, signboards and tool cases.",
      image: "absent.jpg",
      inset: null,
    },
  ],
  "second-edition": [
    "essays",
    {
      authorArt: { image: "" },
      cover: { image: "" },
      about: { start: "I write about public transport.", publication: "", end: "" },
    },
    {
      title: "What the last bus home taught me about waiting",
      slug: "waiting",
      summary: "",
      paragraphs: [
        openSentence +
          " At the first stop I could still see its lights. I had spent the evening giving my mother directions to a clinic in another city. She had insisted on writing down every turn. The lights changed twice before I understood. She knew the way. We were both looking for another reason to stay on the phone.",
        "I called her back and walked home.",
      ],
    },
  ],
  noctilume: [
    "studies",
    { headline: "Street observations", brief: "Available for installations." },
    {
      title: "Your shadow on the station wall",
      brief: "A study of passing time",
      note: "The light changes with each train.",
      instruction: "Use the lamp switch.",
      medium: "HTML + CSS",
      file: "station.html",
      demo: "",
      source: "https://example.org/station",
    },
  ],
};

export async function replaceContent(root, slug, paired = false) {
  const [key, personal, record] = cases[slug];
  const data = join(root, "src", "data");
  const load = async (key) => (await import(pathToFileURL(join(data, key + ".ts")).href))[key];
  const save = (key, value) =>
    writeFileSync(
      join(data, key + ".ts"),
      "export const " + key + " = " + JSON.stringify(value, null, 2) + "\n",
    );
  const profile = await load("profile");
  save("profile", {
    ...profile,
    ...personal,
    name,
    bio: "I work independently in Medan.",
    email: "hello@alexandriaputri.example",
  });
  const records = await load(key);
  const work = [{ ...records[0], ...record }];
  if (slug === "noctilume") {
    writeFileSync(
      join(root, "public/assets/station.html"),
      '<!doctype html><html lang="en"><meta charset="utf-8"><title>Station</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:repeating-linear-gradient(61deg,#21243e 0 12%,#303b5c 12% 16%)}body:has(:checked){background:repeating-linear-gradient(61deg,#e29268 0 12%,#ffd67e 12% 16%)}label{background:#fff3d7;color:#222;padding:1rem 2rem;font:18px system-ui;cursor:pointer}</style><label><input type="checkbox"> Platform lamp</label></html>',
    );
  }
  if (paired) {
    work.push({ ...records[1], inset: null });
    for (const [index, view] of ["bitfield-mobile.webp", "looseleaf.jpg"].entries()) {
      copyFileSync("showcase/public/previews/" + view, join(root, "public/assets", view));
      Object.assign(work[index], { image: view, alt: index ? "Desktop example" : "Phone example" });
    }
  }
  save(key, work);
}
