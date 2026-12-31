import { mount } from "./instrument";
import { forEachSpan } from "./optics";
const get = (id: string) => document.getElementById(id)!;
const scene = get("bench"),
  header = get("exhibit"),
  dial = get("light") as HTMLInputElement;
const knobs = [...document.querySelectorAll<HTMLButtonElement>("[data-angle]")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const stack = (get("leaves") as HTMLCanvasElement).getContext("2d");
const shadow = (get("cast") as HTMLCanvasElement).getContext("2d");
let angle = +dial.value,
  goal = angle,
  raf = 0;
function render(deg: number) {
  angle = deg;
  const t = deg / 90,
    a = (t * Math.PI) / 2;
  if (stack) mount(stack, t);
  if (shadow) {
    shadow.setTransform(
      2.59,
      0,
      0,
      2.59,
      360 + 79 * Math.sin(2 * a) + 10 * t,
      360,
    );
    shadow.clearRect(-200, -140, 360, 280);
    shadow.beginPath();
    forEachSpan(t, (l, r, z) => shadow.rect(l, z, r - l, 0.64));
    shadow.fillStyle = "#271109";
    shadow.fill();
  }
  header.style.setProperty("--turn", String(t));
  const round = Math.round(deg);
  const name = knobs
    .find((b) => +b.dataset.angle! === round)
    ?.textContent?.trim();
  for (const b of knobs)
    if (b.getAttribute("aria-pressed") !== String(+b.dataset.angle! === round))
      b.setAttribute("aria-pressed", String(+b.dataset.angle! === round));
  if (
    get("angle").textContent === round + "°" &&
    dial.hasAttribute("aria-valuetext")
  )
    return;
  dial.value = String(round);
  dial.setAttribute(
    "aria-valuetext",
    round + " degrees" + (name ? ", " + name : ""),
  );
  get("angle").textContent = round + "°";
}
const steps = [...document.querySelectorAll<HTMLElement>("[data-step]")];
let described = -1;
function describe() {
  const index = angle <= 11 ? 0 : angle >= 79 ? 2 : 1;
  if (described === index) return;
  described = index;
  for (const e of steps)
    e.setAttribute("aria-hidden", String(+e.dataset.step! !== index));
}
function direct(d: number) {
  cancelAnimationFrame(raf);
  raf = 0;
  goal = d;
  if (d !== angle) render(d);
  describe();
}
function select(target: number) {
  const start = angle;
  direct(start);
  goal = target;
  if (reduce.matches || target === start) return direct(target);
  const now = performance.now(),
    duration = 220 + Math.abs(target - start) * 9;
  function next(ms: number) {
    const t = Math.max(0, Math.min(1, (ms - now) / duration));
    if (t >= 1) return direct(target);
    render(start + (target - start) * t * t * (3 - 2 * t));
    describe();
    raf = requestAnimationFrame(next);
  }
  raf = requestAnimationFrame(next);
}
function settle() {
  if (raf) direct(goal);
}
reduce.addEventListener("change", settle);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) settle();
});
if ("IntersectionObserver" in window)
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) settle();
  }).observe(scene);
dial.oninput = () => direct(+dial.value);
for (const b of knobs) b.onclick = () => select(+b.dataset.angle!);
let drag: { x: number; angle: number; id: number } | undefined;
scene.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  direct(angle);
  drag = { x: e.clientX, angle, id: e.pointerId };
  scene.setPointerCapture(e.pointerId);
};
scene.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const d = drag.angle + ((e.clientX - drag.x) * 180) / scene.clientWidth;
  direct(Math.min(90, Math.max(0, d)));
};
scene.onlostpointercapture = (e) => {
  if (drag?.id !== e.pointerId) return;
  drag = undefined;
  const stop = Math.round(angle / 45) * 45;
  if (Math.abs(angle - stop) < 4) select(stop);
};
if (shadow && stack) {
  render(angle);
  describe();
  scene.classList.add("ready");
  get("controls").hidden = false;
}
