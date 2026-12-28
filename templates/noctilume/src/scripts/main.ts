export {};

document.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((trigger) => {
  const id = trigger.dataset.open;
  if (!id || typeof HTMLDialogElement === "undefined") return;
  const panel = document.getElementById(id);
  if (!(panel instanceof HTMLDialogElement) || typeof panel.showModal !== "function") return;
  trigger.hidden = false;
  const about = document.querySelector<HTMLElement>(".about");
  if (about) about.hidden = true;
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

// Mount only the chosen document. A sketch owns its controls and playback lifecycle.
const choices = document.querySelectorAll<HTMLButtonElement>("nav button");
function selectStudy(button: HTMLButtonElement) {
  if (button.getAttribute("aria-pressed") === "true") return;
  for (const choice of choices) {
    const selected = choice === button;
    choice.setAttribute("aria-pressed", String(selected));
    const id = choice.getAttribute("aria-controls");
    const study = id && document.getElementById(id);
    if (!study) continue;
    study.hidden = !selected;
    const frame = study.querySelector("iframe");
    if (!frame) continue;
    if (selected && frame.dataset.src) frame.src = frame.dataset.src;
    else frame.removeAttribute("src");
  }
}

choices.forEach((button) =>
  button.addEventListener("click", () => {
    selectStudy(button);
    // A longer study can move the selector below the viewport after it received focus.
    if (button.matches(":focus-visible")) {
      button.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    }
  }),
);

const nav = document.querySelector("nav");
nav?.addEventListener("keydown", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const i = Array.from(choices).indexOf(event.target);
  if (i < 0 || event.metaKey || event.altKey || event.ctrlKey) return;
  const key = event.key;
  const target =
    key === "ArrowRight"
      ? i + 1
      : key === "ArrowLeft"
        ? i - 1
        : key === "Home"
          ? 0
          : key === "End"
            ? choices.length - 1
            : null;
  if (target === null) return;
  event.preventDefault();
  const next = choices[(target + choices.length) % choices.length];
  next.focus({ preventScroll: true });
  next.click();
});

document.querySelectorAll<HTMLElement>(".stage article").forEach((study, i) => {
  study.hidden = i !== 0;
  const frame = study.querySelector("iframe");
  if (!frame?.parentElement || !frame.dataset.src) return;
  frame.parentElement.hidden = false;
  if (i === 0) frame.src = frame.dataset.src;
});
document.querySelector(".stage")?.classList.remove("directory");
const rail = nav?.closest<HTMLElement>(".rail");
if (rail) rail.hidden = false;
