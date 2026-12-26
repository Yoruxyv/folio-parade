const movie = document.querySelector("video");
const cards = [...document.querySelectorAll<HTMLElement>("[data-clip]")];
const links = [
  ...document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#shot-"]'),
];
const note = document.querySelector<HTMLElement>("[role=status]")!;
const gap = document.querySelector<HTMLElement>(".gap")!;
let pending: HTMLElement | undefined;
function show(current?: HTMLElement) {
  cards.forEach((el) => (el.hidden = el !== current));
  links.forEach((link) =>
    link.setAttribute(
      "aria-current",
      String(current?.dataset.clip === link.hash.slice(1)),
    ),
  );
  gap.hidden = !!current;
}
function sync() {
  if (!movie || pending || movie.seeking || movie.error) return;
  if (!cards.some((c) => c.dataset.start !== undefined)) return;
  show(
    cards.find(
      (c) =>
        Number(c.dataset.start) <= movie.currentTime &&
        movie.currentTime < Number(c.dataset.end),
    ),
  );
}
function readSelection(loadStart = false) {
  const chosen = cards.find((c) => c.dataset.clip === location.hash.slice(1));
  const card = chosen ?? cards[0]!;
  pending = undefined;
  show(card);
  if (!movie || (!chosen && !loadStart)) return;
  movie.pause();
  if (card.dataset.start === undefined || movie.error) return;
  pending = card;
  if (movie.readyState < 1) movie.load();
  else seek();
}
function seek() {
  if (!movie || !pending) return;
  const selected = pending;
  pending = undefined;
  if (
    !Number.isFinite(movie.duration) ||
    Number(selected.dataset.end) > movie.duration + 0.01
  ) {
    note.textContent =
      "Timing differs from this file. Check the breakdown and scrub manually.";
    return;
  }
  movie.currentTime = Number(selected.dataset.start);
}
links.forEach((link) =>
  link.addEventListener("click", () => {
    if (location.hash === link.hash) readSelection(true);
  }),
);
window.addEventListener("hashchange", () => readSelection(true));
if (movie) {
  movie.addEventListener("loadedmetadata", seek);
  movie.addEventListener("timeupdate", sync);
  movie.addEventListener("seeked", sync);
  movie.addEventListener("ended", sync);
  movie.addEventListener("error", () => {
    pending = undefined;
    note.textContent =
      "Playback unavailable. Open the breakdown or try the film file.";
  });
  window.addEventListener("pagehide", () => movie.pause());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) movie.pause();
  });
}
readSelection();
