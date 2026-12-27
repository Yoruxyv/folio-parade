import type { Sample } from "./types";

// Use one object per example. A source can also use text like "Fade in [[duration|six seconds]]."
// Keep each phrase ID unique in its sample. List refs in reading order, even when sources move.
export const samples: Sample[] = [
  {
    id: "juice", name: "Juice bar",
    sources: [
      { id: "first", label: "08:12", parts: [
        "For Friday, can we get ", { id: "initial", text: "three crates of oranges" },
        " and ", { id: "pink", text: "twelve kilos of pink grapefruit" }, "?",
      ] },
      { id: "revision", label: "08:19", parts: [
        "Change of plan. ", { id: "change", text: "Make that four crates of oranges instead" }, ".",
      ] },
      { id: "extra", label: "08:23", parts: [
        "Oh, and ", { id: "uncertain", text: "a bag or two of limes" }, " if you have them.",
      ] },
    ],
    results: [
      { id: "orange", label: "Oranges", value: "4 crates", status: "corrected", refs: ["initial", "change"],
        why: "“Instead” replaces the earlier three crates. Pack four in total." },
      { id: "grapefruit", label: "Pink grapefruit", value: "12 kg", status: "supported", refs: ["pink"],
        why: "The first text specifies the variety and weight. The later change applies only to oranges." },
      { id: "lime", label: "Limes", value: "How many?", status: "ambiguous", refs: ["uncertain"],
        why: "The buyer suggests two possible quantities. Confirm one bag or two before picking." },
    ],
  },
  {
    id: "cafe", name: "Café",
    sources: [
      { id: "base", label: "16:30", parts: [
        "For counter pickup, we’ll take ", { id: "main", text: "six kilos of lemons" }, ".",
      ] },
      { id: "addition", label: "16:42", parts: [
        "Add ", { id: "tarts", text: "another two kilos of lemons" }, " for the tarts, please.",
      ] },
      { id: "collection", label: "16:45", parts: [
        "We’ll ", { id: "day", text: "collect on Saturday" }, ". Thanks!",
      ] },
    ],
    results: [
      { id: "lemon", label: "Lemons", value: "8 kg", status: "supported", refs: ["main", "tarts"],
        why: "“Another” adds two kilos to the original six. The order now calls for eight kilos." },
      { id: "pickup", label: "Pickup day", value: "Saturday", status: "supported", refs: ["day"],
        why: "The buyer names Saturday as the collection day in the last message." },
      { id: "time", label: "Pickup time", value: "Missing", status: "absent", refs: [],
        why: "The buyer gives a day but no hour. The timestamps tell us when the texts arrived. Ask when to have the crate ready." },
    ],
  },
];
