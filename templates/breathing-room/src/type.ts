import { matches, toggle } from "./intersect.ts";
const get = (id: string) => document.getElementById(id)!;
const buttons = Array.from(
  document.querySelectorAll<HTMLButtonElement>(".verb"),
);
const words = buttons.map((button) =>
  button.querySelector<HTMLElement>(".word")!,
);
const papers = Array.from(
  document.querySelectorAll<HTMLElement>("article[data-skills]"),
).map((node, i) => ({
  name: node.querySelector("h3")!.textContent!,
  description: node.querySelector(".essay p")!.textContent!,
  intro: node.querySelector(".work-link span:nth-child(3)")!.lastChild!
    .textContent!,
  skills: JSON.parse(node.dataset.skills!) as string[],
  art: node.querySelector(".rose"),
  href: node.querySelector("a")!.hash,
  i,
}));
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const portrait = matchMedia("(max-width:840px)");
let chosen: string[] = [],
  frame = 0,
  slide = 0,
  start = 0,
  original = 0;
const widthAxis = (width: number) => '"wdth" ' + width + ',"opsz" 26';
let measure: number[][] = [],
  W = 0,
  H = 0,
  gap = 0,
  relative = 0,
  disc = 0,
  minH = 0;

// Read three actual font instances. Choose a width axis before changing point size.
function calibrate() {
  const sample = document.createElement("span");
  sample.className = "word";
  sample.style.cssText =
    "position:absolute;visibility:hidden;left:0;top:0;font-size:100px;width:max-content;pointer-events:none";
  document.body.append(sample);
  measure = words.map((w) => {
    sample.textContent = w.textContent;
    return [25, 90, 151].map((v) => {
      sample.style.fontVariationSettings = widthAxis(v);
      return sample.getBoundingClientRect().width;
    });
  });
  sample.remove();
  const stage = get("stage"),
    st = getComputedStyle(buttons[0]);

  W = stage.clientWidth;
  const base =
    document.querySelector("header")!.offsetHeight +
    get("prompt").parentElement!.offsetHeight;
  minH = buttons.length * parseFloat(st.minHeight || "0") || 0;
  H = Math.max(
    parseFloat(getComputedStyle(stage).minHeight),
    get("type").clientHeight - base,
  );
  // Recompute from the viewport when the results have made the page taller.
  if (portrait.matches) H = Math.max(minH, innerHeight - base - 6);
  gap =
    parseFloat(st.paddingLeft) +
    parseFloat(st.paddingRight) +
    parseFloat(st.gap) * (portrait.matches ? 1 : 2) +
    (buttons[0].firstElementChild as HTMLElement).offsetWidth +
    12;
  disc = (buttons[0].lastElementChild as HTMLElement).getBoundingClientRect()
    .width;
  relative = portrait.matches ? 0 : Math.min(disc * 0.55, disc - 38);
}
const pressure = words.map(() => 0);
const desired = () =>
  buttons.map((b) => Number(chosen.includes(b.dataset.key!)));
function paint(x: number) {
  const narrow = portrait.matches;
  const scale = narrow ? 1 : 1 - x * 0.635;
  const availableHeight = narrow ? Math.max(minH, H * (1 - 0.62 * x)) : H;
  const slack = Math.max(0, availableHeight - minH);
  const weights = pressure.map((value) => 1 + value * 1.28);
  const sum = weights.reduce((a, b) => a + b, 0);
  const heights = weights.map((w) => minH / buttons.length + (slack * w) / sum);
  get("verbs").style.gridTemplateRows = heights
    .map((y) => Math.max(0.01, (y / availableHeight) * buttons.length) + "fr")
    .join(" ");
  const v = get("verbs"),
    r = get("results");
  v.style.width = 100 * scale + "%";
  v.style.flex = narrow ? "0 0 " + availableHeight + "px" : "";
  r.style.width = narrow ? "100%" : 100 * (1 - scale) + "%";
  r.style.clipPath = narrow
    ? "inset(0 0 " + 100 * Math.max(0, 1 - x) + "% 0)"
    : "";
  for (let i = 0; i < words.length; i++) {
    const word = words[i],
      w = W * scale - gap - (disc - relative * x);
    const [a, b, c] = measure[i];
    const max = Math.max(1, heights[i] * 0.995);
    const target = (w / max) * 100;
    const width =
      target < b
        ? 25 + (65 * (target - a)) / Math.max(0.01, b - a)
        : 90 + (61 * (target - b)) / Math.max(0.01, c - b);
    const fitted = Math.max(25, Math.min(151, width));
    const size = Math.max(
      1,
      Math.min(max, (w / Math.max(a, Math.min(c, target))) * 99.4),
    );
    // Set a printer's mark in surplus measure. It turns out of the line as the type closes.
    const space = Math.max(0, w - (size * c) / 100);
    const mark = word.nextElementSibling as SVGElement;
    const radius = narrow
      ? 0
      : Math.min(space * 0.575, heights[i] * 0.76) * Math.max(0, 1 - 1.85 * x);
    word.style.transform =
      "translateX(" + (i % 2 ? 1 : -1) * radius * 0.59 + "px)";
    mark.style.width = radius + "px";
    mark.style.transform = "rotate(" + x * (i % 2 ? -105 : 105) + "deg)";
    mark.style.opacity = String(Math.min(1, radius / 50));
    word.style.fontWeight = String(
      870 -
        Math.round(
          185 *
            Math.max(0, Math.sin(x * Math.PI)) *
            Math.max(0, 1 - pressure[i]),
        ),
    );
    word.style.fontSize = size + "px";
    word.style.fontVariationSettings = widthAxis(fitted);
    const plus = buttons[i].lastElementChild as HTMLElement;
    plus.style.width = disc - relative * x + "px";
  }
}
function resize() {
  if (!buttons.length) return;
  cancelAnimationFrame(frame);
  buttons.forEach((b) => {
    (b.lastElementChild as HTMLElement).style.width = "";
  });
  calibrate();
  desired().forEach((v, i) => (pressure[i] = v));
  slide = chosen.length > 1 ? 1 : chosen.length ? 0.76 : 0;
  paint(slide);
}
const tension = get("tension") as HTMLInputElement;
const bend = get("bend");
function adjust() {
  const y = 350 - Number(tension.value) * 3.2;
  const svg = get("matches").querySelector("[data-study=curve]");
  svg?.querySelector(".handle")?.setAttribute("cy", String(y));
  svg
    ?.querySelector(".arm")
    ?.setAttribute("d", "M60 350L160 " + y + " M540 30L440 350");
  svg
    ?.querySelectorAll(".trace")
    .forEach((path, i) =>
      path.setAttribute(
        "d",
        "M60 350C160 " + (350 + ((y - 350) * i) / 11) + " 440 350 540 30",
      ),
    );
  tension.style.setProperty("--fill", tension.value + "%");
  get("amount").textContent = tension.value + "%";
}
if (tension) tension.oninput = adjust;
function reveal() {
  const results = get("results"),
    out = get("matches");
  const selected = matches(papers, chosen);
  const goal = chosen.length > 1 ? 1 : chosen.length ? 0.76 : 0;
  const solo = selected.length === 1;
  results.classList.toggle("shared", chosen.length > 1);
  buttons.forEach((b) =>
    b.setAttribute("aria-pressed", String(chosen.includes(b.dataset.key!))),
  );
  if (goal) {
    results.hidden = false;
    out.getAnimations().forEach((a) => a.cancel());
    out.replaceChildren();
    bend.hidden = true;
    results.classList.toggle("vacant", !selected.length);
    const empty = document.getElementById("empty");
    if (empty) empty.hidden = !!selected.length;
    get("count").textContent =
      chosen.join(" + ") +
      " / " +
      selected.length +
      (selected.length === 1 ? " match" : " matches");
    for (const entry of selected) {
      const link = document.createElement("a"),
        t = document.createElement("strong"),
        label = document.createElement("span");
      link.href = entry.href;
      link.className = solo ? "match solo" : "match";
      t.textContent = entry.name;
      label.textContent = entry.intro + " Read notes →";
      if (solo && entry.art) {
        link.append(entry.art.cloneNode(true));
        if (entry.art.getAttribute("data-study") === "curve")
          bend.hidden = false;
      }
      if (solo)
        label.textContent =
          entry.skills.join(" + ") + " / " + label.textContent;
      link.append(t, label);
      out.append(link);
    }
    if (!bend.hidden) adjust();
    results.scrollTop = 0;
    if (!reduced.matches) {
      out.animate(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        {
          duration: 510,
          delay: 140,
          easing: "cubic-bezier(.18,.73,.28,1)",
          fill: "backwards",
        },
      );
      out
        .querySelectorAll<SVGGraphicsElement>(".trace,.stroke,.card")
        .forEach((node, i) => {
          const card = node.classList.contains("card");
          node.animate(
            [
              { opacity: 0, translate: card ? "-80px 60px" : "0 15px" },
              { opacity: 1, translate: "0px 0px" },
            ],
            {
              duration: card ? 600 : 420,
              delay:
                150 +
                i * (card ? 66 : node.classList.contains("trace") ? 32 : 6),
              fill: "backwards",
              easing: "cubic-bezier(.19,.74,.2,1)",
            },
          );
        });
      const lines = out.querySelectorAll(".rose:not(.plate) ellipse");
      lines.forEach((line, i) =>
        line.animate(
          [
            { transform: "rotate(0deg)" },
            { transform: "rotate(" + i * 7.5 + "deg)" },
          ],
          {
            duration: 620 + 18 * i,
            delay: 190,
            fill: "backwards",
            easing: "cubic-bezier(.24,.8,.28,1.2)",
          },
        ),
      );
    }
  } else results.hidden = true;
  get("prompt").textContent = goal
    ? "Choose again to remove"
    : "Pick one or more skills";
  cancelAnimationFrame(frame);
  start = performance.now();
  original = slide;
  const from = pressure.slice(),
    to = desired();
  words.forEach((word, i) => {
    word.getAnimations().forEach((a) => a.cancel());
    if (!reduced.matches && to[i] !== from[i])
      word.animate(
        [
          { translate: "0 0" },
          { translate: "0 " + (to[i] ? -0.065 : 0.06) + "em", offset: 0.32 },
          { translate: "0 0" },
        ],
        { duration: 630, easing: "ease-in-out" },
      );
  });
  const animate = (now: number) => {
    const t = reduced.matches
      ? 1
      : Math.max(0, Math.min(1, (now - start) / 650));
    const k = 1 - Math.pow(1 - t, 4) * Math.cos(t * 5.5);
    slide = Math.min(1.065, Math.max(0, original + (goal - original) * k));
    to.forEach((value, i) => (pressure[i] = from[i] + (value - from[i]) * k));
    paint(slide);
    if (t < 1) frame = requestAnimationFrame(animate);
  };
  animate(start);
}
if (buttons.length) {
  const reset = document.getElementById("reset");
  const prompt = get("prompt").textContent;
  get("prompt").hidden = false;
  buttons.forEach((b) => {
    if (!papers.some((p) => p.skills.includes(b.dataset.key!))) return;
    b.disabled = false;
    b.addEventListener("click", () => {
      chosen = toggle(reset || chosen.includes(b.dataset.key!) ? chosen : [], b.dataset.key!);
      get("prompt").textContent = chosen.length
        ? "Pick again to remove"
        : prompt;
      reveal();
    });
  });
  document.getElementById("undo")?.addEventListener("click", () => {
    const key = chosen.at(-1);
    const button = buttons.find((b) => b.dataset.key === key);
    button?.click();
    button?.focus({ preventScroll: true });
  });
  reset?.addEventListener("click", () => {
    chosen = [];
    reveal();
    buttons[0].focus({ preventScroll: true });
  });
  resize();
  document.fonts.ready.then(resize);
  window.addEventListener("resize", resize);
  reduced.addEventListener("change", resize);
}
if (buttons.length && typeof ResizeObserver !== "undefined") {
  const observer = new ResizeObserver(() => {
    if (get("stage").clientWidth !== W) resize();
  });
  observer.observe(get("stage"));
}
