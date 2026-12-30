/** All names and work below are fictional. Edit this one file to change the entire shop. */
export interface Reading {
  label?: string;
  key?: string;
  context: string;
  behavior: string;
}
export interface Pair {
  word: string;
  question: string;
  change: string;
  readings: [Reading, Reading];
}
export interface Project {
  id: string;
  title: string;
  subject: string;
  tools: string;
  year: string;
  role: string;
  problem: string;
  decision: string;
  tradeoff: string;
  test: string;
  sign?: Pair;
  source?: string;
  excerpt?: string;
}
export interface Portfolio {
  name: string;
  role: string;
  intro: string;
  about: string;
  email: string;
  work: Project[];
  experience?: { dates: string; role: string; detail: string }[];
  github?: string;
  resume?: string;
  showTiger?: boolean;
  sample?: boolean;
}

export const portfolio: Portfolio = {
  name: "Alma Ray",
  role: "Design systems engineer",
  intro:
    "I design accessible controls. One shop sign shows why the words matter.",
  about:
    "I work where a short label has to carry a long explanation. Before I write a component, I sketch its smallest screen, its longest message and what happens if the request fails.",
  email: "alma@example.com",
  sample: true,
  experience: [
    {
      dates: "2024 – Now",
      role: "Design systems engineer",
      detail:
        "Building checkout controls, writing recovery messages and maintaining the examples in a component library.",
    },
    {
      dates: "2022 – 24",
      role: "Frontend developer",
      detail:
        "I worked on order forms and keyboard navigation for a small team building retail tools.",
    },
  ],
  work: [
    {
      id: "ledger",
      title: "Pocket Ledger",
      subject: "Checkout labels",
      tools: "TypeScript / React",
      year: "2026",
      role: "Interface design and implementation",
      problem:
        "A draft button and a discount banner both used “Save”. An edit meant for the button made the banner read “Save draft 20%”.",
      decision:
        "Each component gets its own key. The button saves unfinished work and announces success after confirmation. The banner formats a discount and performs no action.",
      tradeoff:
        "Two messages cost another review whenever a label changes. In exchange, the offer can move its number when the language changes and the button can describe its own action.",
      test: "Check the pending, confirmed and rejected writes with a keyboard. Then remove the discount and check that the offer disappears. The sign shows only the wording. It does not store purchases or measure conversions.",
      excerpt: `const percent = new Intl.NumberFormat('en', { style: 'percent' })
const copy = {
  'draft.save': () => 'Save draft',
  'offer.save': (rate: number) => {
    if (!(rate > 0 && rate <= 1)) return null
    return 'Save ' + percent.format(rate)
  },
}
copy['draft.save']()
copy['offer.save'](0.2)`,
      sign: {
        word: "Save",
        question: "Am I keeping my work or getting a better price?",
        change:
          "I separated a draft action from a discount. Each component owns its wording.",
        readings: [
          {
            label: "Save draft",
            key: "draft.save",
            context: "Draft button",
            behavior: "Keep the current edits and announce the result.",
          },
          {
            label: "Save 20%",
            key: "offer.save",
            context: "Sale banner",
            behavior: "Describe a discount without creating a button.",
          },
        ],
      },
    },
    {
      id: "press",
      title: "Pattern Press",
      subject: "Form controls",
      tools: "CSS / Web Components",
      year: "2025",
      role: "Component API and keyboard behavior",
      problem:
        "Two “Apply” controls shared the same form. Pressing Enter in the coupon field sometimes changed a shopper’s delivery filters instead.",
      decision:
        "I split the controls into sibling forms with their own submit handlers. A coupon rejection stays associated with the field. The filter form announces the new result count after the list updates.",
      tradeoff:
        "Each form has its own busy state. A shared order summary must ignore late responses from older requests.",
      test: "Submit each form from its input, repeat with a rejected code and confirm that the other form never submits. Try a very long label with the browser text size doubled.",
      excerpt: `<form action="/coupon" method="post">
  <label>Coupon <input name="code" required /></label>
  <button type="submit">Apply code</button>
</form>
<form action="/items" method="get">
  <label>Category <input name="category" /></label>
  <button type="submit">Apply filters</button>
</form>`,
      sign: {
        word: "Apply",
        question: "Am I spending a code or changing what I can see?",
        change:
          "Each action now belongs to a separate form, with its own submit handler.",
        readings: [
          {
            label: "Apply code",
            key: "coupon.apply",
            context: "Promo form",
            behavior: "Validate the code and update the order total.",
          },
          {
            label: "Apply filters",
            key: "filters.apply",
            context: "Item list",
            behavior: "Refresh the list and announce how many items match.",
          },
        ],
      },
    },
    {
      id: "shift",
      title: "Late Shift",
      subject: "Order recovery",
      tools: "TypeScript / HTML",
      year: "2024",
      role: "Navigation and accessibility",
      problem:
        "“Return” could lead back to a receipt or begin a product return. On narrow screens a nearby sentence that explained the difference disappeared.",
      decision:
        "I made the receipt destination a normal link. The return request starts with a button that opens a confirmation step and returns focus on cancellation. Both labels wrap instead of shrinking into icons.",
      tradeoff:
        "Longer text takes an extra line at narrow widths. The receipt still needs a fallback for an expired link.",
      test: "Tab through both actions. Open the confirmation, cancel it and verify focus. Reopen the receipt from a copied URL with no prior browser history.",
      excerpt: `<a href="/orders/42/receipt">View receipt</a>
<button type="button" aria-haspopup="dialog"
        aria-controls="return-dialog">
  Return item
</button>`,
      sign: {
        word: "Return",
        question: "Am I heading back or sending something back?",
        change:
          "One message describes a link. The other starts a return request.",
        readings: [
          {
            label: "View receipt",
            key: "order.receipt",
            context: "History link",
            behavior: "Open the receipt at its permanent address.",
          },
          {
            label: "Return item",
            key: "item.return",
            context: "Order button",
            behavior: "Ask for confirmation before starting a return.",
          },
        ],
      },
    },
  ],
};
