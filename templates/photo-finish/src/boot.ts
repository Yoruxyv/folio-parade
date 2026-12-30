import {
  align,
  clock,
  readingAt,
  splitText,
  number,
  type Pair,
} from "./lib/traces.ts";
import { Lane } from "./lib/lane.ts";

const get = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const one = <T extends HTMLElement = HTMLElement>(q: string) =>
  document.querySelector<T>(q)!;
const all = <T extends HTMLElement = HTMLElement>(q: string) =>
  Array.from(document.querySelectorAll<T>(q));
const move = (node: HTMLElement) => node.focus({ preventScroll: true });

// Fit the local headline face while allowing extra-long text to wrap.
function fit() {
  let ctx: CanvasRenderingContext2D | null;
  try {
    ctx = document.createElement("canvas").getContext("2d");
  } catch {
    return;
  }
  if (!ctx) return;
  for (const block of all(".fit")) {
    if (!block.clientWidth) continue;
    const parent = getComputedStyle(block.parentElement!);
    ctx.font = "italic 700 100px " + parent.fontFamily;
    const str = block.textContent!.toUpperCase();
    const width = ctx.measureText(str).width / 100;
    const spacing = -0.032;
    const px = parseFloat(parent.fontSize);
    const desired =
      (block.clientWidth * 0.965) /
      Math.max(0.1, width + spacing * Math.max(0, str.length - 1));
    const size = Math.max(Math.min(px, 29), Math.min(px, desired));
    block.style.fontSize = size + "px";
    block.style.letterSpacing = "-.032em";
    block.style.lineHeight = size < px * 0.8 ? ".93" : "";
  }
}
document.fonts.ready.then(() => {
  document.documentElement.classList.toggle(
    "plain-face",
    !document.fonts.check("700 24px Finish") ||
      !document.fonts.check("italic 700 24px Finish"),
  );
  fit();
  document.documentElement.classList.add("calibrated");
});
window.addEventListener("resize", fit);

type Entry = { id: string; key: string; name: string; pair: Pair };
const available = JSON.parse(get("pairs")?.textContent ?? "[]") as Entry[];
const entries = available
  .map((s) => ({ ...s, data: align(s.pair) }))
  .filter((s) => s.data.available);
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const race = get("race");
const picker = get<HTMLFieldSetElement>("runpick");
const slider = get<HTMLInputElement>("seek");
const lanes = entries.length ? [new Lane("a"), new Lane("b")] : [];
let current = entries[0];
let elapsed = 0,
  index = 0,
  end = 0,
  active = false,
  seen = true,
  request = 0,
  stamp = -1;
let open = false;
const title = document.title;

function size() {
  if (!open) return;
  lanes.forEach((l) => l.size());
  draw();
}
function draw() {
  const { rows, finishA, finishB, first } = current.data;
  const { unit } = current.pair.a;
  const at = rows[index].at;
  const last = index === rows.length - 1;
  const text = clock(at);
  const readyA = at >= finishA!,
    readyB = at >= finishB!;
  const setter = (el: HTMLElement, value: string) => {
    if (el.textContent !== value) el.textContent = value;
  };
  setter(one(".clock"), text);
  slider.value = String(at);
  slider.style.setProperty("--fill", (end ? (100 * at) / end : 0) + "%");
  slider.setAttribute("aria-valuetext", text + " elapsed");
  lanes.forEach((l) => l.draw(rows, index));
  get<HTMLButtonElement>("previous").disabled = index === 0;
  get<HTMLButtonElement>("advance").disabled = last;
  get<HTMLButtonElement>("split").disabled = first < 0;
  setter(
    get("toggle"),
    active ? "Pause" : last ? "Replay" : reduced.matches ? "Result" : "Resume",
  );
  let headline = "Two builds, one clock.";
  let explain =
    "Watch the markers for completed " +
    unit +
    ". Both lanes use the same elapsed time.";
  if (reduced.matches)
    explain =
      "Step through the observations or choose Result to see both finishes.";
  if (
    (current.data.rows[index].a === null && !readyA) ||
    (current.data.rows[index].b === null && !readyB)
  ) {
    headline = "A gap in the trace.";
    explain = "An observation is missing. The next sample may pick up later.";
  } else if (index === first) {
    headline = "First observed split.";
    explain = splitText(current.data, unit, current.pair.a.singular);
  } else if (last) {
    headline =
      finishA === finishB
        ? "A tie at the tape."
        : finishA! < finishB!
          ? "A finishes first."
          : "B finishes first.";
    explain = "Faded poses mark earlier samples.";
  } else if (readyB || readyA) {
    headline = (readyA ? "A" : "B") + " reaches the tape.";
    explain =
      "One lane freezes at the finish. The other continues on the shared clock.";
  } else if (first >= 0 && index > first) {
    headline = "Where they split.";
    explain = splitText(current.data, unit, current.pair.a.singular);
  }
  get("change-link").hidden = !last;
  setter(get("caption"), headline);
  setter(get("explain"), explain);
}
function announce() {
  get("announce").textContent =
    one(".clock").textContent +
    " elapsed. " +
    lanes
      .map(
        (l, i) =>
          (i === 0 ? "A " : "B ") +
          l.el.querySelector(".lane-work")!.textContent,
      )
      .join(". ") +
    ". " +
    get("caption").textContent;
}
function render(ms: number) {
  if (!active || !open || !seen || document.hidden) return;
  if (stamp < 0) stamp = ms;
  elapsed = Math.min(
    end,
    elapsed + (Math.min(Math.max(0, ms - stamp), 100) * end) / 7200,
  );
  stamp = ms;
  const next = readingAt(current.data.rows, elapsed);
  if (index !== next) {
    index = next;
    if (elapsed >= end) active = false;
    draw();
    if (!active) announce();
  }
  if (active) request = requestAnimationFrame(render);
}
function schedule() {
  cancelAnimationFrame(request);
  stamp = -1;
  if (open && active && seen && !document.hidden)
    request = requestAnimationFrame(render);
}
function setPoint(i: number, play = false) {
  index = Math.max(0, Math.min(i, current.data.rows.length - 1));
  elapsed = current.data.rows[index].at;
  active = play && !reduced.matches;
  draw();
  schedule();
  if (!active) announce();
}
function choose(key: string, play: boolean) {
  current = entries.find((s) => s.key === key) ?? entries[0];
  const { pair, data } = current;
  end = data.rows.at(-1)!.at;
  slider.max = String(end);
  for (const radio of picker.querySelectorAll("input"))
    radio.checked = radio.value === current.key;
  get("kind").textContent = pair.synthetic ? "Synthetic data" : "Recorded data";
  get("total").textContent = clock(end);
  get("race-title").textContent = current.name;
  get("race-title").classList.toggle("long-title", current.name.length > 22);
  get<HTMLAnchorElement>("log-link").href = "#log-" + current.key;
  get<HTMLAnchorElement>("change-link").href = "#case-" + current.id;
  document.title = current.name + " · Comparison · " + title;
  lanes[0].set(
    pair.a.name,
    pair.a.unit,
    pair.a.total,
    data.finishA!,
    pair.a.singular,
  );
  lanes[1].set(
    pair.b.name,
    pair.b.unit,
    pair.b.total,
    data.finishB!,
    pair.b.singular,
  );
  lanes.forEach((l) => l.size());
  const initial =
    reduced.matches && play
      ? data.first < 0
        ? data.rows.length - 1
        : data.first
      : 0;
  setPoint(initial, play);
}
const links = all<HTMLAnchorElement>(".case-link");
const cases = all<HTMLElement>("article.case");
const runFor = (hash: string) => entries.find((s) => "race-" + s.key === hash);
type SavedView = { scroll: number; sample?: number };
function show(hash: string, focus = true, restore?: SavedView) {
  const entry = runFor(hash);
  active = false;
  open = !!entry;
  schedule();
  document.title = title;
  if (race) {
    race.hidden = !open;
    get("poster").hidden = open;
  }
  const node = get(hash);
  const article = node?.closest("article") ?? null;
  for (const a of cases) a.hidden = article !== a;
  for (const link of links)
    link.setAttribute("aria-expanded", String(link.hash === "#" + article?.id));
  for (const log of all<HTMLDetailsElement>("details.log"))
    log.open = log === node;
  if (node?.tagName === "DETAILS") fillLog(node as HTMLDetailsElement);
  if (entry) {
    seen = true;
    choose(entry.key, restore?.sample === undefined);
    if (restore?.sample !== undefined) setPoint(restore.sample);
    window.scrollTo(0, restore?.scroll ?? 0);
    if (focus) move(get("race-title"));
  } else {
    fit();
    if (article)
      document.title = article.getAttribute("aria-label") + " · " + title;
    if (restore?.scroll !== undefined) window.scrollTo(0, restore.scroll);
    else if (article && node !== article)
      node.scrollIntoView({ block: "start" });
    else if (node && hash !== "start") node.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    if (focus) {
      if (node?.tagName === "DETAILS") move(node.querySelector("summary")!);
      else if (hash === "start") move(one(".signature"));
      else if (node) move(node);
    }
  }
}
function go(fragment: string) {
  try {
    history.replaceState(
      { scroll: scrollY, sample: open ? index : undefined },
      "",
      location.href,
    );
    if ("#" + fragment !== location.hash)
      history.pushState({}, "", "#" + fragment);
    show(fragment);
  } catch {
    location.hash = fragment;
  }
}
function fillLog(log: HTMLDetailsElement) {
  if (!log.open) return;
  const entry = entries.find((s) => "log-" + s.key === log.id);
  if (!entry) return;
  const { rows, first } = entry.data;
  const table = log.querySelector("table")!;
  if (!log.dataset.loaded) {
    const container = document.createDocumentFragment();
    for (const [i, r] of rows.entries()) {
      const tr = document.createElement("tr");
      if (i === first) tr.className = "split-row";
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = clock(r.at);
      tr.append(heading);
      for (const k of ["a", "b"] as const) {
        const td = document.createElement("td");
        td.textContent = r[k] === null ? "No sample" : number(r[k]!);
        tr.append(td);
      }
      container.append(tr);
    }
    table.querySelector("tbody")!.replaceChildren(container);
    table.querySelector("caption")!.textContent =
      "All samples · " + entry.pair.a.unit;
    const csv = log.querySelector<HTMLAnchorElement>(".csv")!;
    const raw = [
      "elapsed_ms,work_a,work_b",
      ...rows.map((r) => [r.at, r.a, r.b].join(",")),
    ].join("\r\n");
    csv.href = "data:text/csv;charset=utf-8," + encodeURIComponent(raw);
    csv.download =
      (entry.pair.synthetic ? "synthetic-" : "") + entry.key + ".csv";
    csv.hidden = false;
    log.dataset.loaded = "true";
  }
  const focus = entry === current ? index : Math.max(0, first);
  const row = table.tBodies[0].rows[focus];
  table.querySelector("[aria-current]")?.removeAttribute("aria-current");
  row.setAttribute("aria-current", "true");
  const box = log.querySelector<HTMLElement>(".log-window")!;
  box.scrollTop = row.offsetTop - box.clientHeight * 0.37;
}
if (entries.length) {
  get("replay").hidden = false;
  get("direct").hidden = true;
  get("replay").onclick = () => go("race-" + entries[0].key);
  get("toggle").onclick = () => {
    if (active) {
      active = false;
      schedule();
      draw();
      announce();
    } else if (reduced.matches)
      setPoint(
        index === current.data.rows.length - 1
          ? Math.max(0, current.data.first)
          : current.data.rows.length - 1,
      );
    else setPoint(index === current.data.rows.length - 1 ? 0 : index, true);
  };
  get("restart").onclick = () =>
    setPoint(reduced.matches ? Math.max(0, current.data.first) : 0, true);
  get("previous").onclick = () => setPoint(index - 1);
  get("advance").onclick = () => setPoint(index + 1);
  get("split").onclick = () => setPoint(current.data.first);
  slider.oninput = () =>
    setPoint(readingAt(current.data.rows, Number(slider.value)));
  slider.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      setPoint(index + (["ArrowLeft", "ArrowDown"].includes(e.key) ? -1 : 1));
    }
  };
  picker.onchange = (event) => {
    const radio = event.target as HTMLInputElement;
    go("race-" + radio.value);
    move(radio);
  };
  for (const btn of all<HTMLButtonElement>(".rerun")) {
    btn.hidden = false;
    btn.onclick = () =>
      go("race-" + entries.find((s) => s.id === btn.dataset.case)!.key);
  }
  for (const log of all<HTMLDetailsElement>("details.log"))
    log.addEventListener("toggle", () => fillLog(log));
  if (typeof ResizeObserver !== "undefined")
    new ResizeObserver(size).observe(one(".runway"));
  else window.addEventListener("resize", size);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      schedule();
    }).observe(race);
  reduced.addEventListener("change", () => {
    active = false;
    schedule();
    if (open) draw();
  });
  document.addEventListener("visibilitychange", schedule);
  window.addEventListener("pagehide", () => {
    seen = false;
    schedule();
  });
  window.addEventListener("pageshow", () => {
    seen = race.getBoundingClientRect().bottom > 0;
    schedule();
  });
  get<HTMLImageElement>("athlete")
    .decode()
    .then(size)
    .catch(() => {});
}
document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  )
    return;
  const anchor = event.target.closest("a");
  if (!anchor?.getAttribute("href")?.startsWith("#")) return;
  event.preventDefault();
  go(anchor.hash.slice(1));
});
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("hashchange", () =>
  show(location.hash.slice(1), true, history.state),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && open) {
    go("start");
    move(get("replay"));
  }
});
show(location.hash.slice(1), false);
