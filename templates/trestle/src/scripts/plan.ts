const frame = document.querySelector<HTMLElement>(".drawing");
const switches = document.querySelector<HTMLElement>(".states");
const printButton = document.querySelector<HTMLButtonElement>("[data-print]");
const index = document.querySelector("details");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
if (frame && switches) {
  const views = switches.querySelectorAll<HTMLButtonElement>("[data-view]");
  switches.hidden = false;
  for (const target of views)
    target.addEventListener("click", () => {
      frame.dataset.state = target.dataset.view;
      for (const item of views)
        item.setAttribute("aria-pressed", String(item === target));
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
