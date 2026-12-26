export {};

document.querySelectorAll<HTMLElement>("[data-detail]").forEach((piece) => {
  const id = piece.dataset.detail;
  if (!id || typeof HTMLDialogElement === "undefined") return;
  const dialog = document.getElementById(id);
  if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== "function") return;
  const button = document.createElement("button");
  button.dataset.open = dialog.id;
  button.setAttribute("aria-haspopup", "dialog");
  button.append(...piece.childNodes);
  button.addEventListener("click", () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  const byline = piece.nextElementSibling;
  if (byline instanceof HTMLElement) byline.hidden = true;
  piece.replaceWith(button);
});
document.querySelectorAll("dialog").forEach((panel) => {
  panel.querySelector("[data-close]")?.addEventListener("click", () => panel.close());
  panel.addEventListener("click", (event) => {
    const b = panel.getBoundingClientRect();
    if (
      event.target === panel &&
      (event.clientX < b.left ||
        event.clientX > b.right ||
        event.clientY < b.top ||
        event.clientY > b.bottom)
    )
      panel.close();
  });
});

// Preserve natural portrait proportions. Square files keep the original two-up rack.
for (const image of document.querySelectorAll<HTMLImageElement>(".tiles img")) {
  const size = () =>
    image.closest("article")?.classList.toggle("tall", image.naturalHeight > image.naturalWidth * 1.2);
  if (image.complete) size();
  else image.addEventListener("load", size, { once: true });
}

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let dog = document.querySelector<SVGSVGElement>("svg.pip");

function roll() {
  if (!dog?.parentElement || reduced.matches) return;

  // The sign stays put even when another filter interrupts a lap.
  const { left, width } = dog.parentElement.getBoundingClientRect();
  const exit = window.innerWidth - left + width * 0.2;
  const entry = -left - width;
  // Replaying the SVG also restarts the wheels, stride, ears and scarf.
  const fresh = document.importNode(dog, true);
  dog.replaceWith(fresh);
  dog = fresh;
  dog.animate(
    [
      { transform: "none" },
      { transform: `translateX(${exit}px) rotate(-12deg)`, offset: 0.24, easing: "step-end" },
      { transform: `translateX(${entry}px)`, offset: 0.241 },
      { transform: "translateX(-14vw) translateY(-55%) rotate(-15deg)", offset: 0.76 },
      { transform: "translateX(1vw) rotate(4deg)", offset: 0.93 },
      { transform: "none" },
    ],
    { duration: 1500, easing: "ease-in-out" },
  );
}

reduced.addEventListener("change", () => {
  if (reduced.matches) dog?.getAnimations().forEach((animation) => animation.cancel());
});

const filters = document.querySelectorAll<HTMLButtonElement>(".filters button");
filters.forEach(
  (button, i) =>
    (button.onclick = () => {
      if (button.getAttribute("aria-pressed") === "true") return roll();
      const tiles = [...document.querySelectorAll<HTMLElement>("[data-kind]")];
      for (const tile of tiles)
        for (const animation of tile.querySelector(".print")?.getAnimations() ?? []) {
          if (animation.id === "reorder") animation.cancel();
        }
      const positions = new Map(
        tiles.filter((tile) => !tile.hidden).map((tile) => [tile, tile.getBoundingClientRect()]),
      );
      filters.forEach((el) => el.setAttribute("aria-pressed", String(el === button)));
      tiles.forEach((el) => (el.hidden = i !== 0 && el.dataset.kind !== button.dataset.filter));
      if (reduced.matches) return;
      roll();
      tiles
        .filter((tile) => !tile.hidden)
        .forEach((tile, n) => {
          const start = positions.get(tile);
          const end = tile.getBoundingClientRect();
          const from = start
            ? { translate: start.x - end.x + "px " + (start.y - end.y) + "px" }
            : { translate: "0 24px", rotate: "5deg", opacity: 0 };
          tile
            .querySelector(".print")
            ?.animate(
              [
                from,
                { transform: "rotateX(-8deg) rotate(2deg)", offset: 0.66 },
                { translate: "0 0", rotate: "0deg", opacity: 1 },
              ],
              {
                id: "reorder",
                duration: 570,
                delay: Math.min(n, 4) * 32,
                easing: "cubic-bezier(.24,.77,.3,1.02)",
                fill: "backwards",
              },
            );
        });
    }),
);

const filterBar = document.querySelector<HTMLElement>(".filters");
if (filters.length && filterBar) filterBar.hidden = false;
