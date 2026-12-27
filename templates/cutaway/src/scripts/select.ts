// Every address already targets the corresponding static result or quotation.
// Enhancement moves only the active quotation, returning it to the same line on phones.
const root = document.documentElement;
const stage = document.querySelector<HTMLElement>(".stage")!;
const seal = stage.querySelector<HTMLAnchorElement>("[data-seal]");
const articles = Array.from(document.querySelectorAll<HTMLElement>("[data-sample]"));
const tabs = document.querySelectorAll<HTMLAnchorElement>(".switcher [data-example]");
const lines = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-result]"));
const quotes = lines.map(line => document.getElementById(line.hash.slice(1))!);
const wide = matchMedia("(min-width: 60rem)");
let current = articles[0];
let selected: HTMLAnchorElement | undefined;
let active: HTMLElement | undefined;
let address = "";

function positionQuote() {
  if (!active || !selected) return;
  if (wide.matches) stage.append(active);
  else selected.after(active);
  sizeGap();
}
function sizeGap() {
  if (active) stage.style.setProperty("--gap", active.offsetHeight / 2 + "px");
}
const measure = new ResizeObserver(sizeGap);

function focusOn(target: HTMLElement) {
  target.focus({ preventScroll: true });
  const { top, bottom } = target.getBoundingClientRect();
  if (top < 0 || bottom > innerHeight) target.scrollIntoView({ block: "center" });
}

function show(hash: string, action?: HTMLAnchorElement) {
  const key = hash.slice(1);
  const next = articles.find(a => a.id === key || key.startsWith(a.id + ".")) ??
    articles.find(a => key === "transcript." + a.id || key.startsWith("source." + a.id + ".") || key.startsWith("fragment." + a.id + ".")) ??
    (hash && hash !== "#top" ? current : articles[0]);
  if (!next) return;
  address = hash;
  const previous = selected;
  if (active && selected) {
    measure.disconnect();
    active.hidden = true;
    selected.after(active);
  }
  selected = lines.find(line => line.hash === hash);
  active = selected ? quotes[lines.indexOf(selected)] : undefined;
  if (!action) root.classList.add("still");
  for (const article of articles) {
    article.hidden = article !== next;
    article.toggleAttribute("data-enter", !!action && article === next && next !== current);
  }
  current = next;
  for (const tab of tabs) {
    if (tab.hash === "#" + current.id) tab.setAttribute("aria-current", "true");
    else tab.removeAttribute("aria-current");
  }
  for (const [i, line] of lines.entries()) {
    line.setAttribute("aria-expanded", String(selected === line));
    line.setAttribute("aria-controls", quotes[i].id);
    quotes[i].hidden = selected !== line;
  }
  const first = next.querySelector<HTMLAnchorElement>("[data-result]")!;
  if (seal) {
    seal.href = first.hash;
    seal.tabIndex = active ? -1 : 0;
  }
  document.body.toggleAttribute("data-motion", !!action);
  document.body.toggleAttribute("data-opening", !!active && !previous);
  if (active && selected) {
    positionQuote();
    measure.observe(active);
    document.body.dataset.state = active.dataset.status;
  } else delete document.body.dataset.state;
  if (!action) {
    void stage.offsetWidth;
    root.classList.remove("still");
  }
  if (key.startsWith("fragment.")) {
    const target = document.getElementById(key);
    if (target) {
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
    }
  } else if (action?.hasAttribute("data-return") && previous) focusOn(previous);
  else if (active) {
    if (action || document.activeElement?.closest("[hidden]")) focusOn(active);
    if (!wide.matches && selected) {
      const rect = active.getBoundingClientRect();
      if (rect.bottom > innerHeight || selected.getBoundingClientRect().top < 0) {
        selected.scrollIntoView({ block: "start" });
      }
    }
  } else if (action?.classList.contains("back")) focusOn(first);
  else if (previous && !action && document.activeElement?.closest("[hidden]")) focusOn(previous);
}

function followAddress() {
  if (address !== location.hash) show(location.hash);
}

if (current) {
  root.setAttribute("data-ready", "");
  show(location.hash);
  document.addEventListener("click", event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>(
      "[data-result],[data-example],[data-return],[data-seal]"
    );
    if (!link) return;
    event.preventDefault();
    const hash = link === selected ? "#" + current.id : link.hash;
    if (hash !== location.hash) {
      try { history.pushState(null, "", hash); }
      catch { location.hash = hash; }
    }
    show(hash, link);
  });
  addEventListener("popstate", followAddress);
  addEventListener("hashchange", followAddress);
  wide.addEventListener("change", positionQuote);
}
