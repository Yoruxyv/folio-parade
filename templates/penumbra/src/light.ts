import { instrument } from "./instrument.ts";
const draw = instrument(
  document.querySelector<HTMLCanvasElement>("#armillary")!,
);
import { project, orbit } from "./optics.ts";
const el = (s: string) => document.getElementById(s)!;
const range = el("light") as HTMLInputElement,
  button = el("shift");
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
const hasCase = !!el("fix");
let angle = 0,
  tween = 0,
  goal = 0,
  previous = -1;
function render(x: number) {
  angle = Math.max(0, Math.min(1, x));
  const deg = Math.round(angle * 90);
  if (previous === deg) return;
  previous = deg;
  draw?.(deg / 90);
  el("slice").setAttribute("d", hasCase ? project(angle) : orbit(angle));
  el("shadow").setAttribute(
    "transform",
    "translate(550 317) rotate(" +
      (11 - 27 * angle) +
      ") scale(" +
      (1.19 - 0.15 * angle - 0.19 * Math.sin(angle * Math.PI)) +
      ")",
  );
  el("cast").setAttribute(
    "transform",
    "translate(198 684) matrix(1 0 " +
      (0.89 - 1.57 * angle) +
      " " +
      (0.135 + 0.115 * Math.sin(angle * Math.PI)) +
      " 0 0)",
  );
  el("lamp").setAttribute("cx", String(0.41 + angle * 0.18));
  el("gleam").setAttribute(
    "gradientTransform",
    "translate(" + (0.32 - angle * 0.65) + " 0)",
  );
  el("needle").setAttribute(
    "transform",
    "rotate(" + (-45 + 90 * angle) + " 550 317)",
  );
  range.value = String(deg);
  const other = angle >= 0.5;
  if (hasCase && el("fix").hidden === other) {
    el("fix").hidden = !other;
    el("symptom").hidden = other;
  }
  button.textContent = other
    ? reduce.matches
      ? "Return the light"
      : "Replay the turn"
    : "Move the light";
  el("angle").textContent = deg + "°";
  range.setAttribute(
    "aria-valuetext",
    deg +
      " degrees, " +
      (hasCase
        ? deg === 0
          ? "two receipts"
          : deg === 90
            ? "one key"
            : "between views"
        : "orbital study"),
  );
  el("zero").setAttribute("aria-pressed", String(deg === 0));
  el("ninety").setAttribute("aria-pressed", String(deg === 90));
}
function move(to: number, replay = false) {
  cancelAnimationFrame(tween);
  tween = 0;
  goal = to;
  const from = angle,
    start = performance.now();
  if (reduce.matches) {
    render(replay ? 0 : to);
    return;
  }
  function next(now: number) {
    const elapsed = now - start;
    const opening = replay && elapsed <= 1620;
    const t = opening
      ? Math.min(1, elapsed / 1080)
      : Math.min(1, Math.max(0, elapsed - (replay ? 1620 : 0)) / 2300);
    const s = t * t * t * (10 - 15 * t + 6 * t * t);
    const a = opening ? from : replay ? 0 : from;
    render(a + ((opening ? 0 : to) - a) * s);
    if (opening || t < 1) tween = requestAnimationFrame(next);
    else tween = 0;
  }
  tween = requestAnimationFrame(next);
}
button.hidden = el("console").hidden = false;
button.onclick = () =>
  tween ? move(goal ? 0 : 1) : angle < 0.5 ? move(1) : move(1, true);
el("zero").onclick = () => move(0);
el("ninety").onclick = () => move(1);
range.oninput = () => {
  cancelAnimationFrame(tween);
  tween = 0;
  goal = Number(range.value) / 90;
  render(goal);
};
function settle() {
  if (tween) {
    cancelAnimationFrame(tween);
    tween = 0;
    render(goal);
  }
}
reduce.addEventListener("change", () => {
  settle();
  previous = -1;
  render(angle);
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) settle();
});
render(0);
// Let a horizontal gesture steer the instrument. Vertical pans stay native.
const stage = el("armillary").closest<HTMLElement>(".installation")!;
let grip: number | undefined;
stage.onpointerdown = (e) => {
  if (e.button !== 0) return;
  grip = e.clientX;
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove = (e) => {
  if (grip === undefined || !stage.hasPointerCapture(e.pointerId)) return;
  const delta = (e.clientX - grip) / (stage.clientWidth * 0.48);
  if (!delta) return;
  cancelAnimationFrame(tween);
  tween = 0;
  grip = e.clientX;
  render(angle + delta);
};
stage.onlostpointercapture = () => {
  grip = undefined;
  if (angle < 0.095 || angle > 0.905) move(Math.round(angle));
};
