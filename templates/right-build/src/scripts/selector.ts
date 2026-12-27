import { axes, key, options, title, type Axis, type Profile, type Selection } from "../lib/catalogue";

type Config = Pick<Profile, "colors" | "labels"> & { variants: Selection[]; version: string };
const root = document.querySelector<HTMLElement>("#selector")!;
const { variants, labels, version, colors }: Config = JSON.parse(root.dataset.config!);
const form = root.querySelector("form")!;
const result = root.querySelector<HTMLElement>("#result")!;
const announcement = root.querySelector<HTMLElement>("#announcement")!;
const piece = document.querySelector<HTMLElement>("#piece")!;
const caption = document.querySelector<HTMLElement>("#identity")!;
const exploded = document.querySelector<HTMLButtonElement>("#explode");
const meter = piece.querySelector<SVGRectElement>("#meter");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let choice: Selection = { ...variants[0] };
const route = (value: Selection) => `build/${version}/${key(value)}`;

function paint(axis?: Axis) {
  const matched = variants.find(v => key(v) === key(choice));
  const source = matched && document.getElementById(`guide/${version}/${key(matched)}`)?.querySelector<HTMLElement>(".target");
  // Synchronously remove the former destination, even during interrupted animation.
  result.replaceChildren();
  const label = title(choice, labels);
  const summary = matchSummary(source, label);
  if (source) result.append(source.cloneNode(true));
  else showBlocked(summary);
  caption.textContent = label;
  announcement.textContent = summary;
  piece.classList.toggle("unavailable", !source);
  piece.classList.remove("archived");
  const color = colors?.[choice.system] ?? "#ff5518";
  piece.style.setProperty("--shell", color);
  const platforms = options(variants, "system", choice.system);
  const position = platforms.indexOf(choice.system) / Math.max(1,platforms.length - 1);
  if (meter) meter.style.transform = "translateX(" + (position * 187) + "px)";
  document.documentElement.style.setProperty("--accent", color);
  for (const name of axes) {
    const available = options(variants, name, choice.system);
    const inputs = form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`);
    const constant = variants.every(v => v[name] === available[0]);
    const group = inputs[0]?.closest("fieldset");
    if (group) group.hidden = !available.length || (constant && choice[name] === available[0]);
    for (const input of inputs) {
      input.checked = input.value === choice[name];
      input.disabled = !available.includes(input.value);
      input.closest("label")!.hidden = input.disabled;
    }
    const mark = { system: ".sys-ink", cpu: ".cpu-ink", package: ".pack-ink" }[name];
    const fallback = available.length ? "…" : name === "cpu" ? version : "";
    const markLabel = labels[choice[name] ?? ""] ?? fallback;
    const value = (name === "cpu" && markLabel.length > 7 && choice.cpu ? choice.cpu : markLabel).toUpperCase();
    piece.querySelectorAll(mark).forEach(el => {
      const max = name === "cpu" ? 7 : 13;
      el.textContent = value.length <= max ? value : value.slice(0, max-1) + "…";
    });
  }
  if (axis && exploded) animate(axis);
}
function matchSummary(source: HTMLElement | null | undefined, label: string) {
  if (source) return `${label}. ${source.querySelector("strong")?.textContent}. ${source.querySelector(".needs")?.textContent}.`;
  const missing = axes.find(a => !choice[a] && options(variants, a, choice.system).length);
  if (missing) return `Choose a ${missing === "cpu" ? "processor" : "package"} for ${labels[choice.system]}.`;
  const compatible = variants.filter(v => v.system === choice.system && v.cpu === choice.cpu);
  const alternatives = compatible.flatMap(v => v.package ? [labels[v.package]] : []).join(" or ");
  return `No build for ${label}.` + (alternatives ? ` Choose ${alternatives} for this processor.` : "");
}
function showBlocked(message: string, link = "#downloads", action = "See all builds ↓") {
  const text = document.createElement("p");
  text.className = "alert";
  text.textContent = message;
  const anchor = document.createElement("a");
  anchor.href = link;
  anchor.textContent = action;
  anchor.className = "action";
  result.replaceChildren(text, anchor);
}

// Translation is additive so an open plate stays open during the pulse.
function animate(axis: Axis) {
  const order = { system: 0, cpu: 1, package: 2 }[axis];
  for (const [i, layer] of Array.from(piece.querySelectorAll<SVGGElement>(".cover, .middle, .bottom")).reverse().entries()) {
    for (const animation of layer.getAnimations()) {
      if (animation.id === "eject") animation.cancel();
    }
    if (reduced.matches) continue;
    const slide = i === order ? 32 : 6;
    const dx = i === 0 ? -slide : slide;
    const dy = i === 0 ? -slide : slide * 0.5;
    layer.animate(
      [{ transform: "translate(0,0)" }, { transform: `translate(${dx}px,${dy}px)`, offset: 0.35 }, { transform:"translate(0,0)" }],
      { id: "eject", composite: "add", duration: 360, delay: i*26, easing: "ease-out" }
    );
  }
  if (reduced.matches) return;
  piece.querySelectorAll<SVGGElement>(".rotor").forEach(rotor => {
    rotor.getAnimations().forEach(a => a.cancel());
    rotor.animate([{ transform: "rotate(-76deg)" }, { transform: "rotate(0)" }], { duration: 520, easing: "ease-out" });
  });
}

function archive(message: string, record?: HTMLElement | null) {
  form.hidden = true;
  piece.classList.add("unavailable", "archived");
  caption.textContent = "Past or unavailable build";
  showBlocked(message, "#top", "Choose a current build ↑");
  if (record) {
    const link = document.createElement("a");
    const reading = location.hash === "#" + record.id;
    link.href = reading ? "#support" : "#" + record.id;
    link.textContent = reading ? "Support" : "Release notes";
    result.querySelector(".alert")?.append(" ", link);
  }
  announcement.textContent = message;
}

function restore() {
  const raw = location.hash.slice(1);
  // The catalogue uses #guide/... fragments. A separate #build/... fragment
  // prevents browser history traversal from jumping away from the controls.
  const [kind, id, system, cpu, pack, ...rest] = raw.split("/");
  const record = ["build", "guide", "release", "list"].includes(kind);
  if (record && id !== version) {
    const old = document.getElementById(`release/${id}`);
    const reason = old?.querySelector(".alert")?.textContent;
    const message = old ? (reason ? `v${id} withdrawn. ${reason}` : `v${id} is an older release. Check its release notes for available builds.`) : "This release link is unavailable.";
    archive(message, old);
    return;
  }
  if (kind === "build" || kind === "guide") {
    if (!system || !cpu || !pack || rest.length) {
      archive("This build link is incomplete.");
      return;
    }
    const parsed = { system, cpu: cpu === "_" ? undefined : cpu, package: pack === "_" ? undefined : pack };
    if (axes.some(axis => parsed[axis] && !options(variants,axis,system).includes(parsed[axis]!))) {
      archive("This build is no longer listed.");
      return;
    }
    if (variants.length === 1 && key(parsed) !== key(variants[0])) {
      archive("This build link is incomplete.");
      return;
    }
    choice = parsed;
  } else if (!raw || raw === "top") {
    choice = { ...variants[0] };
  } else if (piece.classList.contains("archived") && kind === "support") return;
  form.hidden = variants.length === 1;
  paint();
}

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("change", event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  const axis = input.name as Axis;
  choice[axis] = input.value;
  // If a system changes its option vocabulary, ask for a fresh selection.
  // A tuple with known but incompatible members stays visible as a conflict.
  if (axis === "system") {
    for (const field of ["cpu", "package"] as const) {
      if (!options(variants,field,choice.system).includes(choice[field] ?? "")) delete choice[field];
    }
  }
  paint(axis);
  const hash = "#" + route(choice);
  if (location.hash !== hash) {
    try { history.pushState(null, "", hash); }
    catch { location.hash = hash; }
  }
});
form.querySelectorAll("fieldset").forEach(field => { field.disabled = false; });
if (exploded) {
  exploded.disabled = false;
  exploded.addEventListener("click", () => {
    const open = piece.classList.toggle("open");
    exploded.setAttribute("aria-pressed", String(open));
  });
}
restore();
window.addEventListener("hashchange", restore);
window.addEventListener("pageshow", restore);
