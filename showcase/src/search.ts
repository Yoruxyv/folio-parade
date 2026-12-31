interface SearchEntry {
  slug: string;
  groups: string[];
  terms: string;
  text: string;
}

function normalize(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    .replace(/\b(front|back) end\b/g, "$1end")
    .replace(/\bgit hub\b/g, "github")
    .replace(/\bopensource\b/g, "open source")
    .replace(/\b[a-z]{3,}s\b/g, word => {
      if (word.endsWith("ies")) return word.slice(0, -3) + "y";
      if (word.endsWith("sses")) return word.slice(0, -2);
      return word.endsWith("ss") ? word : word.slice(0, -1);
    })
    .replace(/\bprogrammer\b/g, "developer")
    .replace(/\bfreelance\b/g, "freelancer");
}

// Only correct a single missing, extra or transposed letter in a longer word.
function near(word: string, candidate: string) {
  if (word[0] !== candidate[0] || Math.abs(word.length - candidate.length) > 1) return false;
  let i = 1;
  while (i < word.length && word[i] === candidate[i]) i++;
  if (word.length < candidate.length) return word.slice(i) === candidate.slice(i + 1);
  if (word.length > candidate.length) return word.slice(i + 1) === candidate.slice(i);
  return word[i] === candidate[i + 1] && word[i + 1] === candidate[i] &&
    word.slice(i + 2) === candidate.slice(i + 2);
}

// Keep constraints atomic, especially negations. Never turn "no animation"
// into a request for pages with reduced-motion support.
function intent(query: string) {
  return normalize(query)
    .replace(/\b(?:no|without) (?:screenshot|image|photo)\b/g, "textready")
    .replace(/\b(?:low|minimal|little|reduced) (?:motion|animation)\b/g, "quietmotion")
    .replace(/\b(?:no|without) (?:motion|animation)\b/g, "staticonly")
    .replace(/\b(?:two|2) project\b/g, "pairfit")
    .replace(/\b(?:one|1|single) (?:substantial |large )?project\b/g, "singlefit")
    .replace(/\beasy to (?:maintain|customize|edit)\b/g, "simpleedit")
    .replace(/\bi (am|have|maintain|want|prefer)\b/g, "")
    .replace(/\b(?:a|an|with|something)\b/g, "")
    .replace(/\s+/g, " ").trim()
    .replace(/^backend portfolio$/, "backend");
}

export function createSearch<T extends SearchEntry>(entries: T[], labels: Map<string, string>) {
  const categories = new Map([...labels].map(([id, label]) => [normalize(label), id]));
  const index = entries.map(item => {
    const name = normalize(item.slug);
    const terms = normalize(item.terms);
    const text = normalize(item.text);
    const words = new Set([name, terms, text].join(" ").split(" "));
    return { item, name, terms, text, words };
  });
  const vocabulary = [...new Set(index.flatMap(row => [...row.words]))];

  function correct(word: string) {
    if (word.length < 6 || vocabulary.some(term => term.startsWith(word))) return word;
    const close = vocabulary.filter(term => near(word, term));
    return close.length === 1 ? close[0] : word;
  }

  return (query: string, category = "all"): T[] => {
    const input = intent(query) || normalize(query);
    // Publishing instructions apply to every starter, including future additions.
    if (/^(deploy|deployment|publish)$/.test(input))
      return entries.filter(item => category === "all" || item.groups.includes(category));
    const parts = input.split(" ").map(correct);
    const phrase = parts.join(" ");
    // "Developer" and "developer portfolios" both mean the portfolio filter.
    const group = categories.get(phrase) ?? categories.get(phrase + " portfolio");
    const matches = index.filter(({ item }) => category === "all" || item.groups.includes(category));
    if (!phrase || group) {
      return matches.filter(({ item }) => !group || group === "all" || item.groups.includes(group))
        .map(row => row.item);
    }

    // Complete only the word being typed. A known term like CLI must never
    // expand to "client", even when a filter excludes the exact result.
    const last = parts.pop()!;
    const endings = vocabulary.includes(last) ? [last] : vocabulary.filter(term => term.startsWith(last));
    function rank({ name, terms, text }: typeof index[number]) {
      if (name === phrase) return 4;
      if (name.startsWith(phrase)) return 3;
      if ((" " + terms + " ").includes(" " + phrase + " ")) return 2;
      return Number((" " + text + " ").includes(" " + phrase + " "));
    }
    return matches.filter(({ words }) => parts.every(word => words.has(word)) && endings.some(word => words.has(word)))
      .map(row => ({ item: row.item, rank: rank(row) }))
      .sort((a, b) => b.rank - a.rank)
      .map(row => row.item);
  };
}
