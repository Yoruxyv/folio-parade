import "./picker";
import { withGalleryContext } from "./previewContext";
import { createSearch } from "./search";
import { mountPreviews } from "./screenshots";

const entries = [...document.querySelectorAll<HTMLButtonElement>(".entry")];
const controls = document.querySelectorAll<HTMLButtonElement>("[data-view]");
const zip = document.querySelector<HTMLAnchorElement>(".zip")!;
const guide = document.querySelector<HTMLAnchorElement>(".info")!;
const launch = document.querySelector<HTMLAnchorElement>(".launch")!;
const category = document.querySelector<HTMLSelectElement>("#category")!;
const results = document.querySelector<HTMLOutputElement>("#results")!;
const guides = [...document.querySelectorAll<HTMLElement>(".choices li")];
const guideSummary = document.querySelector<HTMLSpanElement>("#choose > p span")!;
const guideIntro = guideSummary.textContent;
const showAll = document.querySelector<HTMLAnchorElement>("#choose > p a")!;
const collection = document.querySelector<HTMLElement>(".collection")!;
const list = document.getElementById("templates")!;
const query = document.querySelector<HTMLInputElement>("#query")!;
const empty = document.querySelector<HTMLElement>(".empty")!;
const stage = document.querySelector<HTMLElement>(".stage")!;
const clear = document.querySelector<HTMLButtonElement>(".search button")!;
const rail = matchMedia("(max-width: 860px)");
const labels = new Map([...category.options].map(option => [option.value, option.text]));
const options = entries.map((entry, i) => {
  const slug = entry.dataset.template!;
  const article = document.getElementById(slug)!;
  const groups = entry.dataset.categories!.split(" ");
  const details = guides[i].querySelectorAll(".detail span");
  const text = [article.dataset.audience, ...Array.from(details, el => el.textContent)].join(" ");
  return { entry, article, guide: guides[i], slug, groups, terms: article.dataset.terms!, text };
});
const search = createSearch(options, labels);
let visible = entries;
let pending: URL | undefined;

function filter() {
  const matches = search(query.value, category.value);
  for (const item of options) {
    item.entry.hidden = item.guide.hidden = !matches.includes(item);
  }
  clear.hidden = !query.value;
  showAll.hidden = !query.value && category.value === "all";
  guideSummary.textContent = showAll.hidden ? guideIntro :
    matches.length === 1 ? "1 template matches." : matches.length + " templates match.";
  // Keep keyboard and reading order identical to the ranked results.
  if (matches.some(({ entry }, i) => entry !== visible[i])) {
    list.append(...matches.map(match => match.entry));
    document.getElementById("guides")!.append(...matches.map(match => match.guide));
  }
  visible = matches.map(match => match.entry);
  results.value = visible.length + (visible.length === 1 ? " template" : " templates");
}

// Start a filtered list at the selection. When browsing, move only the index
// and only when a tap or resize leaves the selected print partly out of view.
function align(reset = true) {
  list.setAttribute("aria-orientation", rail.matches ? "horizontal" : "vertical");
  const current = list.querySelector<HTMLButtonElement>('[aria-pressed=true]');
  if (!current) return;
  if (rail.matches) {
    const left = current.offsetLeft;
    if (reset || left < list.scrollLeft || left + current.offsetWidth > list.scrollLeft + list.clientWidth)
      list.scrollLeft = left - (list.clientWidth - current.offsetWidth) / 2;
  } else {
    const top = current.offsetTop;
    if (reset || top < list.scrollTop) list.scrollTop = top;
    else if (top + current.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = top + current.offsetHeight - list.clientHeight;
  }
}
new ResizeObserver(() => align(false)).observe(list);

function withoutFilters(current: URL | string) {
  const url = new URL(current);
  url.searchParams.delete("q");
  url.searchParams.delete("category");
  return url;
}

// A held arrow can exceed the browser's history write limit in seconds.
function saveSelection() {
  if (pending && pending.href !== location.href) history.replaceState(history.state, "", pending);
  pending = undefined;
}

// The URL is the complete selection, including when a guide returns without a cached page.
function render(url: URL, change?: "category" | "template" | "view" | "repeat" | "q") {
  const params = url.searchParams;
  const key = params.get("category");
  category.value = [...category.options].find(option => option.value === key)?.value ?? "all";
  if (change !== "q") query.value = (params.get("q") ?? "").slice(0, query.maxLength);
  if (!change || change === "category" || change === "q") filter();
  // Rank a new search first, but keep the selection when clearing it.
  const requested = change === "q" && query.value ? null : params.get("template");
  const current = visible.find(entry => entry.dataset.template === requested) ?? visible[0];
  empty.hidden = !!current;
  stage.hidden = list.hidden = !current;
  const view = params.get("view");
  if (view !== "mobile" && view !== "desktop") params.delete("view");
  const mobile = (params.get("view") ?? document.documentElement.dataset.defaultView) === "mobile";
  options.forEach(({ entry, article }) => {
    const active = entry === current;
    entry.setAttribute("aria-pressed", String(active));
    entry.tabIndex = active ? 0 : -1;
    article.hidden = !active;
  });
  collection.classList.toggle("mobile", mobile);
  controls.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === (mobile ? "mobile" : "desktop")));
  });
  if (current) {
    const slug = current.dataset.template!;
    const name = current.querySelector("strong")!.textContent;
    guide.textContent = name + " guide ↗";
    guide.href = "/portfolios/" + slug + "/";
    launch.setAttribute("aria-label", "Live preview of " + name);
    zip.href = "/downloads/" + slug + ".zip";
    zip.setAttribute("aria-label", "Download ZIP for " + name);
    if (!change || change === "category" || change === "q") align();
    if (change || requested !== null || key || query.value) params.set("template", slug);
  } else {
    params.delete("template");
  }
  if (query.value) params.set("q", query.value);
  else params.delete("q");
  if (category.value === "all") params.delete("category");
  else params.set("category", category.value);
  if (current) {
    const slug = current.dataset.template!;
    const preview = withGalleryContext("/templates/" + slug + "/", params);
    launch.href = preview;
    document.getElementById(slug)!.querySelector<HTMLAnchorElement>(".cover")!.href = preview;
  }
  if (!showAll.hidden) {
    const target = withoutFilters(url);
    target.hash = "choose";
    showAll.href = target.href;
  }
  // A new category is a history stop. Browsing its items or changing size is not.
  pending = change === "category" ? undefined : url;
  if (change === "category") history.pushState(null, "", url);
  if (change !== "repeat") saveSelection();
}

function update(key: "category" | "template" | "view" | "q", value: string, repeated = false) {
  const url = pending ?? new URL(location.href);
  url.searchParams.set(key, value);
  render(url, repeated ? "repeat" : key);
}
query.addEventListener("input", () => update("q", query.value));
empty.querySelector("button")!.addEventListener("click", () => {
  render(withoutFilters(location.href), "category");
  query.focus();
});
list.addEventListener("keyup", saveSelection);
list.addEventListener("focusout", event => {
  if (!(event.relatedTarget instanceof Node && list.contains(event.relatedTarget))) saveSelection();
});
window.addEventListener("blur", saveSelection);
category.addEventListener("change", () => update("category", category.value));
controls.forEach(button =>
  button.addEventListener("click", () => update("view", button.dataset.view!)),
);
window.addEventListener("popstate", () => render(new URL(location.href)));
window.addEventListener("pageshow", event => {
  if (event.persisted) render(new URL(location.href));
});
entries.forEach(entry => {
  entry.addEventListener("click", () => {
    update("template", entry.dataset.template!);
    align(false);
  });
  entry.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const dir = ["ArrowUp", "ArrowLeft"].includes(event.key)
      ? -1
      : ["ArrowDown", "ArrowRight"].includes(event.key)
        ? 1
        : 0;
    if (!dir && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const index = (visible.indexOf(entry) + dir + visible.length) % visible.length;
    const next = event.key === "Home" ? visible[0] : event.key === "End" ? visible.at(-1)! : visible[index];
    next.focus({ preventScroll: true });
    next.scrollIntoView({block: "nearest", inline: rail.matches ? "center" : "nearest"});
    update("template", next.dataset.template!, event.repeat);
  });
});
render(new URL(location.href));
mountPreviews(collection);
collection.inert = false;
clear.addEventListener("click", () => {
  query.value = "";
  update("q", query.value);
  query.focus();
});
document.addEventListener("keydown", event => {
  if (event.key !== "/" || !event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if ((event.target as HTMLElement).closest("input, textarea, select, button, [contenteditable]")) return;
  event.preventDefault();
  query.focus();
  query.select();
});
