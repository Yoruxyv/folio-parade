import { photography } from "./photo";
const frame = document.querySelector<HTMLElement>(".drawing");
const switches = document.querySelector<HTMLElement>(".states");
const printButton = document.querySelector<HTMLButtonElement>("[data-print]");
const index = document.querySelector("details");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
// Size and finish are links to distinct static pages. Carry the choice of
// control across just that navigation, leaving shared URLs unchanged.
const focusKey = "trestle:variant";
const choices = document.querySelectorAll<HTMLAnchorElement>(".choices a");
try {
  const next = sessionStorage.getItem(focusKey);
  sessionStorage.removeItem(focusKey);
  for (const link of choices) {
    const key = (link.matches(".finish") ? "finish:" : "size:") + link.pathname;
    if (next === key && link.matches('[aria-current="page"]')) link.focus();
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button || event.altKey ||
          event.ctrlKey || event.metaKey || event.shiftKey) return;
      try {
        sessionStorage.setItem(focusKey, key);
      } catch {
        // Follow the link normally if storage is unavailable.
      }
    });
  }
} catch {
  // Private browsing can disable session storage.
}
const setPhoto = photography();
if (frame && switches) {
  const views = switches.querySelectorAll<HTMLButtonElement>("[data-view]");
  const links =
    document.querySelectorAll<HTMLAnchorElement>("a[data-extendable]");
  const web = /^https?:$/.test(location.protocol);
  const update = (open: boolean) => {
    const state = open ? "extended" : "closed";
    frame.dataset.state = state;
    for (const item of views)
      item.setAttribute("aria-pressed", String(item.dataset.view === state));
    for (const link of links) {
      const base = link.getAttribute("href")?.split("?")[0];
      if (base)
        link.setAttribute("href", base + (open ? "?view=extended" : ""));
    }
    setPhoto?.(open);
  };
  const read = () =>
    update(new URLSearchParams(location.search).get("view") === "extended");
  switches.hidden = false;
  read();
  addEventListener("popstate", read);
  for (const target of views)
    target.addEventListener("click", () => {
      const open = target.dataset.view === "extended";
      if (web) {
        const url = new URL(location.href);
        if (open) url.searchParams.set("view", "extended");
        else url.searchParams.delete("view");
        history.replaceState(history.state, "", url);
      }
      update(open);
    });
}
document.addEventListener("click", (e) => {
  if (index && e.target instanceof Element && !index.contains(e.target))
    index.open = false;
});
document.addEventListener("keydown", (e) => {
  if (index?.open && e.key === "Escape") {
    index.open = false;
    index.querySelector("summary")?.focus();
  }
});
