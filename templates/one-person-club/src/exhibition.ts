const root = document.documentElement;
const entries = [...document.querySelectorAll<HTMLElement>("[data-entry]")];
const prints = document.querySelectorAll<HTMLElement>("[data-print]");
const tabs = [...document.querySelectorAll<HTMLAnchorElement>("[data-reading]")];
const works = [...document.querySelectorAll<HTMLAnchorElement>("[data-open]")];
const returns = document.querySelectorAll<HTMLAnchorElement>("[data-home]");
const bird = document.querySelector<HTMLButtonElement>("[data-bird]")!;
const prev = document.querySelector<HTMLAnchorElement>("[data-prev]");
const next = document.querySelector<HTMLAnchorElement>("[data-next]");
const pick = document.querySelector<HTMLElement>(".choices");
const counter = document.querySelector<HTMLElement>("[data-status]");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

let index = 0;
let reading = 0;
let lastIndex = -1;
let lastReading = -1;
function address(i: number, j = reading) {
  const id = entries[i].dataset.slug!;
  const club = tabs[j]?.dataset.id ?? tabs[0]?.dataset.id;
  return "#" + id + (club && Number(entries[i].dataset.notes) > 1 ? "/" + club : "");
}
function act(element: HTMLElement, name: string) {
  if (reduce.matches) return;
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}
function show(i: number, j: number) {
  index = i;
  reading = j;
  const changed = lastReading !== reading;
  entries.forEach((entry, k) => {
    entry.hidden = prints[k].hidden = k !== i;
    entry.querySelectorAll<HTMLElement>("[data-note]").forEach((note, n) => {
      note.hidden = n !== j;
    });
    returns[k].href = address(k);
    if (works[k]) {
      works[k].href = address(k);
      works[k].setAttribute("aria-current", String(i === k));
    }
  });
  if (pick) pick.hidden = Number(entries[i].dataset.notes) === 1;
  tabs.forEach((tab, n) => {
    tab.href = address(i, n);
    tab.setAttribute("aria-current", String(n === j));
  });
  if (prev && next && counter) {
    const total = entries.length;
    prev.href = address((i - 1 + total) % total);
    next.href = address((i + 1) % total);
    counter.textContent = i + 1 + " / " + total;
  }
  const inspect = document.querySelector<HTMLButtonElement>("[data-inspect]")!;
  inspect.setAttribute("aria-label", "Look closer at " + entries[i].querySelector("h2")?.textContent);
  if (changed) {
    root.dataset.view = String(j);
    if (tabs[j]) root.dataset.light = tabs[j].dataset.light;
    if (lastReading !== -1) act(bird, "brace");
  }
  if (lastIndex !== i && lastIndex !== -1) act(prints[i], "show-print");
  if (lastReading !== -1) act(entries[i], "speak");
  lastIndex = i;
  lastReading = j;
}
function navigate(event?: HashChangeEvent) {
  const [id, view] = location.hash.slice(1).split("/");
  const item = entries.findIndex((entry) => entry.dataset.slug === id);
  const club = tabs.findIndex((tab) => tab.dataset.id === view);
  if (item >= 0 || !id || id === "top") {
    const nextIndex = Math.max(0, item);
    const changingWork = lastIndex >= 0 && nextIndex !== lastIndex;
    const returning =
      event && (new URL(event.oldURL).hash.startsWith("#case-") || document.activeElement?.closest(".case"));
    show(nextIndex, club < Number(entries[nextIndex].dataset.notes) && club > 0 ? club : 0);
    // Keep the mount fixed while the room changes. In a short viewport the
    // reading tabs may already be far below the top edge of the page.
    if (returning || changingWork) {
      const target =
        pick && !pick.hidden ? tabs[reading] : entries[index].querySelector<HTMLElement>("[data-case]");
      if (target) {
        target.focus({ preventScroll: true });
        const print = prints[index].getBoundingClientRect();
        if (print.top < 0 && innerHeight >= target.getBoundingClientRect().bottom - print.top + 32) {
          prints[index].scrollIntoView({ block: "start" });
        }
        target.scrollIntoView({ block: "nearest" });
      }
    }
  } else if (lastIndex === -1) {
    const target = entries.findIndex((entry) => "case-" + entry.dataset.slug === id);
    show(Math.max(0, target), 0);
  }
}
document.querySelector<HTMLElement>(".exhibits")?.removeAttribute("hidden");
root.classList.add("ready");
navigate();
window.addEventListener("hashchange", navigate);
window.addEventListener("pageshow", (event) => {
  if (event.persisted) navigate();
});

bird.addEventListener("click", () => {
  bird.classList.remove("brace");
  act(bird, "hop");
});
bird.addEventListener("animationend", (e) => {
  if (e.animationName === "hop") bird.classList.remove("hop");
  if (e.animationName === "brace") bird.classList.remove("brace");
});
const motion = document.querySelector<HTMLButtonElement>("[data-motion]")!;
function syncMotion() {
  motion.hidden = reduce.matches;
  bird.disabled = reduce.matches;
  bird.title = reduce.matches ? "Mugi, the paper bird" : "Say hello to Mugi";
  bird.setAttribute("aria-label", bird.title);
}
motion.addEventListener("click", () => {
  const paused = root.classList.toggle("paused");
  motion.title = paused ? "Resume breeze and motes" : "Pause breeze and motes";
  motion.setAttribute("aria-label", motion.title);
});
reduce.addEventListener("change", syncMotion);
syncMotion();

// Take one particular exhibit down for a closer look. Reuse the rendered
// artwork and transcript so a missing picture gets the same fallback here.
const plate = document.querySelector<HTMLDialogElement>("[data-plate]")!;
const inspect = document.querySelector<HTMLButtonElement>("[data-inspect]")!;
const closePlate = plate.querySelector<HTMLButtonElement>("[data-close]")!;
const turn = plate.querySelector<HTMLButtonElement>("[data-turn]")!;
const face = plate.querySelector<HTMLElement>("[data-face]")!;
const verso = plate.querySelector<HTMLElement>("[data-verso]")!;
const title = plate.querySelector<HTMLElement>("h2")!;

function setSide(back: boolean) {
  face.hidden = back;
  verso.hidden = !back;
  turn.querySelector("span")!.textContent = back ? "See front" : "Turn over";
  plate.scrollTop = 0;
  const side = back ? verso : face;
  if (!reduce.matches && plate.open) {
    side.animate(
      [
        { opacity: 0.4, transform: "perspective(1100px) rotateY(" + (back ? "-64deg)" : "64deg)") },
        { opacity: 1, transform: "perspective(1100px) rotateY(0)" },
      ],
      { duration: 420, easing: "cubic-bezier(.16,.69,.25,1)" },
    );
  }
}
if (typeof plate.showModal === "function") {
  inspect.hidden = false;
  inspect.addEventListener("click", () => {
    title.textContent = entries[index].querySelector("h2")!.textContent;
    const print = prints[index].querySelector(".specimen")!;
    face.replaceChildren(print.cloneNode(true));
    const project = returns[index].closest(".case")!;
    const story = project.querySelectorAll(".case-copy > p, .case-copy > pre, .case-copy > dl");
    verso.replaceChildren(...Array.from(story, (node) => node.cloneNode(true)));
    setSide(false);
    plate.showModal();
    plate.scrollTop = 0;
    closePlate.focus({ preventScroll: true });
  });
  turn.addEventListener("click", () => setSide(!face.hidden));
  closePlate.addEventListener("click", () => plate.close());
  plate.addEventListener("click", (event) => {
    if (event.target === plate) plate.close();
  });
  plate.addEventListener("close", () => {
    if (document.activeElement === document.body) inspect.focus({ preventScroll: true });
  });
  window.addEventListener("hashchange", () => {
    if (plate.open) plate.close();
  });
}
