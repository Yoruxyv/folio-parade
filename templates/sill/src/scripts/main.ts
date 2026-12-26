import { pavilion } from "./pavilion";

const supportsDialog =
  typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function";
document.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((trigger) => {
  if (!supportsDialog || !trigger.dataset.open) return;
  const panel = document.getElementById(trigger.dataset.open);
  if (!(panel instanceof HTMLDialogElement)) return;
  trigger.addEventListener("click", () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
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

const spaces = document.querySelectorAll("figure");
const choices = [...document.querySelectorAll(".entries a")].map((link, i) => {
  const button = document.createElement("button");
  button.append(...link.childNodes);
  button.setAttribute("aria-controls", spaces[i].id);
  link.replaceWith(button);
  return button;
});
if (supportsDialog) {
  const link = document.querySelector<HTMLAnchorElement>(".practice-link");
  const about = document.getElementById("about-practice");
  const trigger = document.querySelector<HTMLButtonElement>('[data-open="practice"]');
  if (link && about && trigger) {
    link.hidden = true;
    about.hidden = true;
    trigger.hidden = false;
  }
}
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

let current = Math.max(
  0,
  [...spaces].findIndex((space) => "#" + space.id === location.hash),
);
spaces.forEach((space, i) => {
  space.hidden = i !== current;
  choices[i]?.setAttribute("aria-pressed", String(i === current));
  const bar = space.querySelector<HTMLElement>(".sheets");
  if (!bar) return;
  const plates = space.querySelectorAll<HTMLElement>(".mount");
  const views = bar.querySelectorAll("button");
  if (plates.length !== 2 || views.length !== 2) return;
  plates[1].hidden = true;
  views.forEach(
    (choice, j) =>
      (choice.onclick = () => {
        if (!plates[j].hidden) return;
        plates.forEach((el, k) => {
          el.hidden = k !== j;
          views[k].setAttribute("aria-pressed", String(k === j));
        });
        const image = plates[j].querySelector("img");
        if (!image) return;
        image.getAnimations().forEach((a) => a.cancel());
        if (!reduce.matches)
          image.animate(
            [
              { transform: "translateY(-6%)", opacity: 0 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 440, easing: "cubic-bezier(.25,.8,.18,1)" },
          );
      }),
  );
  bar.hidden = false;
});
choices.forEach((choice, i) =>
  choice.addEventListener("click", () => {
    choices.forEach((button, n) => button.setAttribute("aria-pressed", String(i === n)));
    spaces.forEach((space, n) => (space.hidden = i !== n));
    if (!reduce.matches && i !== current) {
      const photograph = spaces[i].querySelector(".mount:not([hidden]) img");
      photograph?.animate(
        [
          { clipPath: "inset(0 100% 0 0)", transform: "scale(1.04)" },
          { clipPath: "inset(0)", transform: "none" },
        ],
        { duration: 680, easing: "cubic-bezier(.25,.8,.18,1)" },
      );
      spaces[i].querySelector("h2")?.animate(
        [
          { transform: "translateY(16px)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 560, easing: "ease-out" },
      );
    }
    current = i;
    if (innerWidth <= 820 && spaces[i].getBoundingClientRect().top > innerHeight * 0.56)
      spaces[i].scrollIntoView({ block: "center" });
  }),
);

if (supportsDialog) pavilion(reduce);
