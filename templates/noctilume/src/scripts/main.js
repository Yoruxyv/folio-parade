document.querySelectorAll("[data-open]").forEach((trigger) => {
  const panel = document.getElementById(trigger.dataset.open);
  trigger.addEventListener("click", () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
});
document.querySelectorAll("dialog").forEach((panel) => {
  panel.querySelector("[data-close]").addEventListener("click", () => panel.close());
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
const choices = document.querySelectorAll("nav button");
choices.forEach((button) =>
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    for (const choice of choices) {
      const selected = choice === button;
      choice.setAttribute("aria-pressed", String(selected));
      const study = document.getElementById(choice.getAttribute("aria-controls"));
      study.hidden = !selected;
      const frame = study.querySelector("iframe");
      if (!frame) continue;
      if (selected) frame.src = frame.dataset.src;
      else frame.removeAttribute("src");
    }
  }),
);

const nav = document.querySelector("nav");
nav?.addEventListener("keydown", (event) => {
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

if (typeof document.querySelector("#studio").showModal === "function") {
  document.querySelector("[data-open]").hidden = false;
  document.querySelector(".about").hidden = true;
}
document.querySelectorAll(".stage article").forEach((study, i) => {
  study.hidden = i !== 0;
  const frame = study.querySelector("iframe");
  if (!frame) return;
  frame.parentElement.hidden = false;
  if (i === 0) frame.src = frame.dataset.src;
});
document.querySelector(".stage").classList.remove("directory");
if (nav) nav.closest(".rail").hidden = false;
