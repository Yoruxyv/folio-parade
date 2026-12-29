import { localClip } from "./seekable";

const movie = document.querySelector("video");
const cards = [...document.querySelectorAll<HTMLElement>("[data-clip]")];
const links = [
  ...document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#shot-"]'),
];
const note = document.querySelector<HTMLElement>("[role=status]")!;
const breakdown =
  document.querySelector<HTMLAnchorElement>("[data-breakdown]")!;
const gap = document.querySelector<HTMLElement>(".gap")!;
let pending: HTMLElement | undefined;
let preparing: AbortController | undefined;
let prepared = false;
let clipUrl: string | undefined;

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

// Keep a direct text alternative available even if the browser never
// resolves a pending media request or reports an error.
function notice(text = "", card?: HTMLElement) {
  note.textContent = text;
  breakdown.hidden = !text;
  breakdown.hash = card?.id ?? "";
}

function creditsOnly(reason: string) {
  pending = undefined;
  movie?.pause();
  const card = cards.find((c) => !c.hidden);
  const title = card?.querySelector("h2")?.textContent;
  notice(
    title ? `${reason} Showing credits only for “${title}”.` : reason,
    card,
  );
}

function sync() {
  if (!movie || preparing || movie.seeking || movie.error) return;
  if (!pending && !breakdown.hidden) return;
  if (!cards.some((c) => c.dataset.start !== undefined)) return;
  const current = cards.find(
    (c) =>
      Number(c.dataset.start) <= movie.currentTime &&
      movie.currentTime < Number(c.dataset.end),
  );
  // A host returning the whole file can complete a seek at zero instead.
  if (pending) {
    if (movie.readyState < movie.HAVE_CURRENT_DATA) return;
    // Allow for browsers that round media times, but never cross a cut.
    if (
      current !== pending ||
      Math.abs(movie.currentTime - Number(pending.dataset.start)) > 0.1
    ) {
      creditsOnly("The video couldn’t jump to this shot.");
      return;
    }
    pending = undefined;
    notice();
  }
  show(current);
  if (
    location.hash.startsWith("#shot-") &&
    location.hash !== "#" + current?.id
  ) {
    history.replaceState(
      history.state,
      "",
      current ? "#" + current.id : location.pathname + location.search,
    );
  }
}

function readSelection(loadStart = false) {
  const chosen = cards.find((c) => c.dataset.clip === location.hash.slice(1));
  if (!chosen && location.hash && loadStart) return;
  const card = chosen ?? cards[0]!;
  pending = undefined;
  notice();
  show(card);
  if (!movie || (!chosen && !loadStart)) return;
  movie.pause();
  if (card.dataset.start === undefined) {
    creditsOnly("This shot has no cue time.");
    return;
  }
  pending = card;
  notice("Waiting for video. Credits are available now.", card);
  void cue(movie);
}

async function cue(video: HTMLVideoElement) {
  // Rapid selections replace pending, never the in-flight request.
  if (preparing) return;
  if (!prepared) {
    const controller = new AbortController();
    preparing = controller;
    const clip = await localClip(video, controller.signal).catch(() => undefined);
    if (controller.signal.aborted) return;
    preparing = undefined;
    prepared = true;
    if (!pending) return;
    if (clip) {
      clipUrl = URL.createObjectURL(clip);
      video.src = clipUrl;
      video.load();
      return;
    }
  }
  if (video.error || video.networkState === video.NETWORK_NO_SOURCE) {
    creditsOnly("Playback unavailable.");
  } else if (video.readyState < 1) video.load();
  else seek();
}

function seek() {
  if (!movie || preparing || !pending) return;
  if (
    !Number.isFinite(movie.duration) ||
    Number(pending.dataset.end) > movie.duration + 0.01
  ) {
    creditsOnly("Shot timing differs from this file.");
    return;
  }
  try {
    movie.currentTime = Number(pending.dataset.start);
  } catch {
    creditsOnly("The video couldn’t jump to this shot.");
    return;
  }
  if (!movie.seeking) sync();
}

links.forEach((link) =>
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    if (location.hash === link.hash) readSelection(true);
  }),
);
window.addEventListener("hashchange", () => readSelection(true));
if (movie) {
  movie.addEventListener("loadedmetadata", seek);
  movie.addEventListener("loadeddata", sync);
  movie.addEventListener("timeupdate", sync);
  movie.addEventListener("seeked", sync);
  movie.addEventListener("ended", sync);
  // Native play or scrub takes control again after a failed cue.
  for (const event of ["play", "seeking"]) {
    movie.addEventListener(event, () => {
      if (!pending && !movie.error && !breakdown.hidden) {
        notice();
        sync();
      }
    });
  }
  const unavailable = () => {
    if (!preparing) creditsOnly("Playback unavailable.");
  };
  movie.addEventListener("error", unavailable);
  movie
    .querySelector("source:last-of-type")
    ?.addEventListener("error", unavailable);
  window.addEventListener("pagehide", (event) => {
    movie.pause();
    if (event.persisted) return;
    preparing?.abort();
    if (clipUrl) URL.revokeObjectURL(clipUrl);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) movie.pause();
  });
}
readSelection();
