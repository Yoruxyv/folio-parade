const leaves = Array.from(document.querySelectorAll<HTMLElement>("figure"));
const mode = document.querySelector("button");
const wide = matchMedia("(min-width: 850px)");
const book = document.querySelector(".book")!;
const tools = document.querySelector<HTMLElement>(".tools");
const label = document.querySelector(".folio b")!;
const jump = document.querySelector("#jump")!;
const links = [...jump.querySelectorAll("nav a")];
let current = leaves[0]!;
let strip = false;
const paired = () => wide.matches && !strip && leaves.length > 1;
function moveLink(selector: string, to?: HTMLElement) {
  const link = document.querySelector<HTMLAnchorElement>(selector);
  if (!link) return;
  link.hidden = !to;
  if (to) link.href = "#" + to.id;
}
function render(target: HTMLElement) {
  current = target;
  const facing = paired();
  book.classList.toggle("facing", facing);
  leaves.forEach((page, i) => {
    page.hidden = facing && page.dataset.pair !== current.dataset.pair;
    links[i]?.setAttribute("aria-current", page === target ? "page" : "false");
  });
  label.textContent = current.dataset.folio!;
  const visible = leaves.filter((p) => (facing ? !p.hidden : p === current));
  const first = leaves.indexOf(visible[0]!);
  const last = leaves.indexOf(visible[visible.length - 1]!);
  moveLink(".prev", leaves[first - 1]);
  moveLink(".next", leaves[last + 1]);
  if (mode) {
    mode.hidden = !wide.matches;
    mode.textContent = facing ? "Read continuously" : "Facing pages";
  }
}
function align() {
  if (paired()) document.querySelector("header")!.scrollIntoView();
  else current.scrollIntoView({ block: "start" });
}
function follow() {
  const chosen = leaves.find((el) => "#" + el.id === location.hash);
  if (chosen) {
    render(chosen);
    align();
  } else if (!location.hash) render(leaves[0]!);
}
if (tools) tools.hidden = false;
render(current);
follow();
window.addEventListener("hashchange", follow);
jump.addEventListener("click", (e) => {
  const a = e.target instanceof Element ? e.target.closest("a") : null;
  if (a && a.hash === location.hash) follow();
});
mode?.addEventListener("click", () => {
  strip = !strip;
  render(current);
  align();
});
wide.addEventListener("change", () => {
  render(current);
  if (location.hash || scrollY > 100) align();
});
// Keep the index in step with natural reading. A page link remains a durable bookmark.
let queued = false;
window.addEventListener(
  "scroll",
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (paired() || scrollY < 80) return;
      const near = leaves.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= innerHeight * 0.42 && r.bottom > innerHeight * 0.42;
      });
      if (near && near !== current) render(near);
    });
  },
  { passive: true },
);
