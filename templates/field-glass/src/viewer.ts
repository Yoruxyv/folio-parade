import { clamp, geometry, type Point } from "./aim";

const stage = document.querySelector<HTMLElement>(".stage")!;
const lens = stage.querySelector<HTMLElement>(".lens")!;
const copy = lens.querySelector<HTMLElement>(".copy")!;
const tick = document.getElementById("tick")!;
const hint = document.getElementById("hint")!;
const power = document.getElementById("power")!;
const credit = document.getElementById("credit")!;
const button = document.querySelector<HTMLButtonElement>("#overview")!;
const marks = Array.from(
  document.querySelectorAll<HTMLButtonElement>("#points button"),
);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const sourceWidth = Number(stage.dataset.sourceWidth);
const target = (index: number) => {
  const data = marks[index]?.dataset;
  return data
    ? { x: Number(data.x), y: Number(data.y) }
    : stage.querySelector("svg.original")
      ? { x: 76, y: 58 }
      : { x: 50, y: 50 };
};

let point = target(0);
const selection = document.getElementById("selection");
let enabled = true;
let frame = 0;
let inView = true;
let width = 0,
  height = 0;
let powerFactor = 1;
let selected = marks.length ? 0 : -1;

function paint() {
  const { radius, zoom, x, y } = geometry(point, width, height, sourceWidth);
  lens.style.transform = `translate(${x.center - radius}px,${y.center - radius}px)`;
  copy.style.transform = `translate(${x.offset}px,${y.offset}px)`;
  tick.style.left = point.x + "%";
  if (zoom !== powerFactor) {
    powerFactor = zoom;
    power.textContent = zoom + "×";
  }
}

function showSelection(index: number) {
  selected = index;
  if (selection)
    selection.textContent =
      index < 0
        ? ""
        : document.getElementById(
            marks[index].getAttribute("aria-describedby")!,
          )!.textContent;
  marks.forEach((mark, i) => {
    const active = i === index && !mark.hidden;
    mark.setAttribute("aria-pressed", String(active));
    mark.closest("li")!.classList.toggle("active", active);
  });
}

function visible(show: boolean) {
  enabled = show;
  lens.hidden = tick.hidden = power.hidden = !enabled || button.hidden;
  stage.classList.toggle("examining", !lens.hidden);
  if (lens.hidden) finishGlide();
  const label = show ? "Full view" : "Show lens";
  // Keep the existing text node during plate blur. Replacing a pressed
  // button's contents before pointerup can cancel a click in WebKit.
  if (button.textContent !== label) button.textContent = label;
  hint.textContent = stage.matches(":focus-visible")
    ? "Arrow keys to move"
    : show
      ? "Tap image or drag lens"
      : "Tap a detail to magnify";
}

function resize() {
  const rect = stage.getBoundingClientRect();
  if (grip && (width !== rect.width || height !== rect.height))
    releaseGrip(grip.id);
  width = rect.width;
  height = rect.height;
  if (!width || !height) return;
  const { radius, zoom } = geometry(point, width, height, sourceWidth);
  lens.style.width = lens.style.height = radius * 2 + "px";
  copy.style.width = width * zoom + "px";
  copy.style.height = height * zoom + "px";
  const inspect = zoom > 1 && radius >= 24;
  stage.tabIndex = inspect ? 0 : -1;
  if (inspect) {
    stage.setAttribute("role", "group");
    stage.setAttribute(
      "aria-label",
      "Image magnifier. Arrow keys move the lens. Shift moves in fine steps. Enter toggles full view.",
    );
  } else {
    stage.removeAttribute("role");
    stage.removeAttribute("aria-label");
  }
  credit.hidden = inspect;
  button.hidden = hint.hidden = !inspect;
  marks.forEach((mark) => {
    mark.hidden = !inspect;
    (mark.previousElementSibling as HTMLElement).hidden = inspect;
  });
  stage.closest("figure")!.classList.toggle("interactive", inspect);
  visible(enabled);
  showSelection(selected);
  paint();
}

function cancelGlide() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

// A selection survives scrolling, hiding the tab or changing preferences.
// Leave it at the intended target without scheduling more invisible work.
function finishGlide() {
  if (!frame) return;
  cancelGlide();
  point = target(selected);
  paint();
}

reduced.addEventListener("change", () => {
  if (reduced.matches) finishGlide();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) finishGlide();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  if (!inView) finishGlide();
}).observe(stage);

// Interpolate the target itself, so the rim and image obey the same
// constraints through every frame. Direct input interrupts the glide.
function choose(index: number) {
  cancelGlide();
  const from = point;
  const to = target(index);
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const move = enabled && inView && !document.hidden && !reduced.matches;
  const duration = move ? Math.min(420, distance * 9) : 0;
  visible(true);
  showSelection(index);
  const start = performance.now();
  function step(now: number) {
    const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
    const f = 1 - (1 - t) ** 3;
    point = {
      x: from.x + (to.x - from.x) * f,
      y: from.y + (to.y - from.y) * f,
    };
    paint();
    frame = t < 1 ? requestAnimationFrame(step) : 0;
  }
  step(start);
}

function aimAt(x: number, y: number) {
  cancelGlide();
  point = { x: clamp(x), y: clamp(y) };
  if (!enabled) visible(true);
  if (selected !== -1) showSelection(-1);
  paint();
}

type Grip = {
  id: number;
  x: number;
  y: number;
  start: Point;
  onLens: boolean;
  moved: boolean;
  box: DOMRect;
};
let grip: Grip | undefined;

stage.addEventListener("pointerdown", (e) => {
  if (button.hidden || !e.isPrimary || e.button !== 0) return;
  const onLens = lens.contains(e.target as Node);
  const box = stage.getBoundingClientRect();
  grip = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    start: point,
    onLens,
    moved: false,
    box,
  };
  stage.setPointerCapture(e.pointerId);
  stage.classList.add("held");
  if (onLens && frame) {
    cancelGlide();
    showSelection(-1);
  }
  if (!onLens && e.pointerType !== "touch")
    aimAt(
      ((e.clientX - box.left) * 100) / width,
      ((e.clientY - box.top) * 100) / height,
    );
});
stage.addEventListener("pointermove", (e) => {
  if (grip?.id !== e.pointerId) return;
  const dx = e.clientX - grip.x,
    dy = e.clientY - grip.y;
  const slop = e.pointerType === "touch" && !grip.onLens ? 8 : 3;
  if (!grip.moved && Math.hypot(dx, dy) < slop) return;
  grip.moved = true;
  // A swipe on the paper belongs to the page. Only the glass has a
  // touch drag handle, so scrolling cannot dislodge an observation.
  if (!grip.onLens && e.pointerType === "touch") return;
  if (grip.onLens)
    aimAt(
      grip.start.x + (dx * 100) / width,
      grip.start.y + (dy * 100) / height,
    );
  else
    aimAt(
      ((e.clientX - grip.box.left) * 100) / width,
      ((e.clientY - grip.box.top) * 100) / height,
    );
});
stage.addEventListener("pointerup", (e) => {
  if (grip?.id !== e.pointerId || grip.moved) return;
  if (grip.onLens) {
    const rect = lens.getBoundingClientRect();
    aimAt(
      grip.start.x +
        ((e.clientX - rect.left - rect.width / 2) * 100) / width / powerFactor,
      grip.start.y +
        ((e.clientY - rect.top - rect.height / 2) * 100) / height / powerFactor,
    );
  } else
    aimAt(
      ((e.clientX - grip.box.left) * 100) / width,
      ((e.clientY - grip.box.top) * 100) / height,
    );
});
function releaseGrip(id: number) {
  if (id !== grip?.id) return;
  grip = undefined;
  stage.classList.remove("held");
  if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
}
stage.addEventListener("lostpointercapture", (e) => releaseGrip(e.pointerId));
stage.addEventListener("pointercancel", (e) => releaseGrip(e.pointerId));

stage.addEventListener("focus", () => {
  if (stage.matches(":focus-visible")) hint.textContent = "Arrow keys to move";
});
stage.addEventListener("blur", () => visible(enabled));
stage.addEventListener("keydown", (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || button.hidden) return;
  const step = e.shiftKey ? 0.5 : 2;
  switch (e.key) {
    case "ArrowLeft":
      aimAt(point.x - step, point.y);
      break;
    case "ArrowRight":
      aimAt(point.x + step, point.y);
      break;
    case "ArrowDown":
      aimAt(point.x, point.y + step);
      break;
    case "ArrowUp":
      aimAt(point.x, point.y - step);
      break;
    case "Escape":
      visible(false);
      break;
    case "Enter":
    case " ":
      visible(!enabled);
      break;
    default:
      return;
  }
  e.preventDefault();
});
button.addEventListener("click", () => visible(!enabled));
marks.forEach((mark, i) => mark.addEventListener("click", () => choose(i)));
for (const link of document.querySelectorAll<HTMLElement>("[data-aim]")) {
  link.addEventListener("click", () => {
    if (button.hidden) return;
    choose(Number(link.dataset.aim));
    stage.focus({ preventScroll: true });
  });
}
resize();
new ResizeObserver(resize).observe(stage);
