// The scene is a complete still until this controller starts.
// Pausing never rewinds a layer. Changing light never moves a layer.
const scene = document.querySelector<HTMLElement>("[data-journey]")!;
const controls = scene.querySelector<HTMLElement>(".switches")!;
const pause = controls.querySelector<HTMLButtonElement>("[data-pause]")!;
const choices = controls.querySelectorAll<HTMLButtonElement>("[data-time]");
const pane = scene.querySelector<HTMLElement>(".pane")!;
const connection = scene.querySelector("details");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let userPaused = reduce.matches;
let visible = true;
let reading = false;

function sync() {
  scene.dataset.paused = String(userPaused || reading || !visible || document.hidden);
  pause.setAttribute("data-still", String(userPaused || reading));
  const action = userPaused || reading ? "Play" : "Pause";
  pause.setAttribute("aria-label", action + " journey");
  pause.querySelector("span")!.textContent = action;
}
pause.addEventListener("click", () => {
  userPaused = !(userPaused || reading);
  reading = false;
  sync();
});
reduce.addEventListener("change", () => {
  userPaused = reduce.matches;
  sync();
});
connection?.addEventListener("toggle", () => {
  reading = connection.open;
  if (reading) connection.scrollIntoView({ block: "nearest" });
  sync();
});
choices.forEach(choice => choice.addEventListener("click", () => {
  document.documentElement.dataset.light = choice.dataset.time;
  choices.forEach(item => item.setAttribute("aria-pressed", String(item === choice)));
}));
document.addEventListener("visibilitychange", sync);
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(pane);
}
controls.hidden = false;
sync();
