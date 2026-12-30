import { Scene } from "./scene/engine.ts";

// Keep native links usable before the artwork loads and without scripting.
const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>(".worklink"),
);
function showNote() {
  for (const link of links) {
    const active = location.hash === link.hash;
    link.closest("article")!.classList.toggle("selected", active);
    link.setAttribute("aria-expanded", String(active));
    document.getElementById(link.hash.slice(1))!.hidden = !active;
  }
  const current = links.find((link) => link.hash === location.hash);
  if (current) {
    const target = document.getElementById(current.hash.slice(1))!;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
}
for (const link of links)
  link.addEventListener("click", (e) => {
    if (
      location.hash === link.hash &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey
    ) {
      e.preventDefault();
      history.pushState(null, "", "#work");
      showNote();
      link.focus();
    }
  });
window.addEventListener("hashchange", showNote);
showNote();

const hero = document.getElementById("home")!;
const pause = document.querySelector<HTMLButtonElement>("#pause")!;
const play = document.querySelector<HTMLButtonElement>("#play")!;
const preference = matchMedia("(prefers-reduced-motion: reduce)");
async function start() {
  await Promise.all(
    Array.from(
      document.querySelectorAll<HTMLImageElement>("[data-plane]"),
      (img) => img.decode().catch(() => {}),
    ),
  );
  let paused = preference.matches;
  let still = false;
  let next = 4.8;
  let scene: Scene;
  function labels() {
    const action = paused ? "Resume motion" : "Pause motion";
    pause.title = action;
    pause.setAttribute("aria-label", action);
    pause.classList.toggle("still", paused);
    play.querySelector("span")!.textContent = paused
      ? still
        ? "Free flock"
        : "Show formation"
      : next === Infinity
        ? "Replay flight"
        : "Gather flock";
  }
  function flight() {
    if (paused && still) scene.release();
    else scene.gather(42);
    still = paused && !still;
    next = Infinity;
    labels();
  }
  function setPause(value: boolean) {
    paused = value;
    scene.pause(value);
    if (!paused && still) {
      scene.release();
      still = false;
      next = scene.elapsed + 4.8;
    }
    labels();
  }
  try {
    scene = new Scene(
      hero,
      document.getElementById("opening")!,
      paused,
      (t) => {
        if (t >= next) flight();
      },
    );
  } catch {
    hero.classList.remove("ready");
    return;
  }
  pause.hidden = play.hidden = false;
  labels();
  preference.addEventListener("change", (e) => setPause(e.matches));
  pause.addEventListener("click", () => setPause(!paused));
  play.addEventListener("click", flight);
}
void start();
