const notes = Array.from(document.querySelectorAll(".field:not(.written) article"));
const pins = Array.from(document.querySelectorAll<HTMLAnchorElement>(".pin"));
const togglePins = document.querySelector<HTMLButtonElement>(".toggle-pins");
const img = document.querySelector<HTMLImageElement>(".map");
if (img && togglePins && pins.length) {
  const mapReady = () => {
    const available = img.naturalWidth > 0;
    togglePins.hidden = !available;
    img.classList.toggle("unavailable", !available);
  };
  img.addEventListener("load", mapReady);
  img.addEventListener("error", mapReady);
  mapReady();
  togglePins.addEventListener("click", () => {
    const hide = !pins[0].hidden;
    for (const pin of pins) pin.hidden = hide;
    togglePins.textContent = hide ? "Show pins" : "Hide pins";
  });
}
function show() {
  const id =
    notes.find((el) => "#" + el.id === location.hash)?.id || notes[0]?.id;
  for (const note of notes) {
    const selected = note.id === id;
    note.classList.toggle("selected", selected);
    note
      .querySelector("a")
      ?.setAttribute("aria-current", selected ? "location" : "false");
    const copy = note.querySelector<HTMLElement>(".entry");
    if (copy) copy.hidden = !selected;
  }
  for (const pin of pins)
    pin.setAttribute(
      "aria-current",
      pin.hash === "#" + id ? "location" : "false",
    );
}
if (notes.length) {
  show();
  window.addEventListener("hashchange", () => {
    show();
    const item = notes.find((n) => "#" + n.id === location.hash);
    if (item && matchMedia("(max-width:850px)").matches)
      item.scrollIntoView({ block: "nearest" });
  });
}
const bar = document.querySelector<HTMLElement>(".switch");
const link = document.querySelector<HTMLAnchorElement>(".original");
if (img && bar && link && img.dataset.old) {
  const current = img.src,
    alt = img.alt,
    old = img.dataset.old,
    buttons = bar.querySelectorAll("button");
  bar.hidden = false;
  buttons.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        img.src = link.href = i ? current : old;
        img.alt = i ? alt : img.dataset.first || "Before revision";
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(btn === b)),
        );
        if (matchMedia("(max-width:850px)").matches)
          img.closest("figure")?.scrollIntoView({ block: "nearest" });
      }),
  );
}
