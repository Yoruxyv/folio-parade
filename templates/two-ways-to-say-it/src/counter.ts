import { theatre } from "./tiger.ts";
import { slatAngle, travel } from "./timing.ts";
import type { readings } from "./labels.ts";

type Specimen = NonNullable<ReturnType<typeof readings>> & {
  id: string;
  number: string;
  title: string;
};
const find = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const set = (tag: string, word: string) => {
  const box = document.createElement(tag);
  box.textContent = word;
  return box;
};

// Each slat has its own pivot and two occluded skins. Only decorative copies
// rotate. The case text and the announcement use one source for each reading.
function strips(front: HTMLElement, back: HTMLElement, reverse: boolean) {
  const layer = set("div", "");
  layer.className = "slats";
  const parts = Array.from({ length: 9 }, (_, i) => {
    const slat = set("div", "");
    slat.className = "slat";
    slat.style.left = (i * 100) / 9 + "%";
    slat.style.setProperty("--offset", -100 * i + "%");
    for (const side of [front, back]) {
      const face = set("div", "");
      face.className = side === front ? "pane near" : "pane far";
      const art = side.cloneNode(true) as HTMLElement;
      art.removeAttribute("hidden");
      art.style.visibility = "visible";
      face.append(art);
      slat.append(face);
    }
    layer.append(slat);
    return slat;
  });
  front.parentElement!.append(layer);
  return {
    draw(t: number) {
      for (const [i, s] of parts.entries()) {
        const angle = slatAngle(t, i, reverse);
        s.style.transform = "rotateY(" + angle + "deg)";
        s.style.setProperty(
          "--shade",
          String(Math.abs(Math.sin((angle * Math.PI) / 180)) * 0.54),
        );
      }
    },
    dispose() {
      layer.remove();
    },
  };
}

function shop(examples: Specimen[]) {
  const stage = find("#stage"),
    rotor = find("#rotor"),
    button = find<HTMLButtonElement>("#turn");
  const intro = find("#intro"),
    meaning = find("#meaning"),
    name = find("h1"),
    headline = find(".actTitle");
  const open = find<HTMLAnchorElement>("#open-case"),
    map = find("#message-map"),
    live = find("#live");
  const first = find(".first"),
    second = find(".second");
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let example = examples[0],
    scene = 0,
    frame = 0;
  let strip: ReturnType<typeof strips> | undefined;

  const announce = () => {
    if (scene === 0) return "One word on the sign. " + example.word + ".";
    return (
      example.readings
        .map((r) =>
          [r.context, r.label, scene === 2 ? r.key : ""]
            .filter(Boolean)
            .join(", "),
        )
        .join(". ") + "."
    );
  };
  function setup(p: Specimen) {
    example = p;
    find(".first strong").textContent = p.word;
    first.classList.toggle("long", p.word.length > 7);
    second.classList.toggle("stacked", p.stacked);
    second.classList.toggle(
      "adjust",
      !p.stacked && p.readings.some((r) => r.label.length >= 11),
    );
    second.replaceChildren(
      set("small", p.complete ? "Two meanings" : "In review"),
    );
    const dl = find("#message-map dl");
    dl.replaceChildren();
    for (const r of p.readings) {
      const block = set("div", "");
      block.append(set("strong", r.label), set("span", r.context));
      second.append(block);
      dl.append(set("dt", r.key), set("dd", r.label));
    }
    meaning.textContent = p.question;
    find("#message-map p").textContent = p.complete
      ? p.change
      : "These labels need two distinct message keys and complete wording.";
    open.href = "#" + p.id;
    open.setAttribute("aria-label", "Read " + p.title);
    open.textContent = p.number + "  /  " + p.title + " ↗";
  }
  function view() {
    stage.dataset.scene = String(scene);
    intro.hidden = scene !== 0;
    name.classList.toggle("sr", scene !== 0);
    headline.hidden = !scene;
    headline.textContent =
      scene === 1
        ? "One word,\ntwo jobs."
        : example.complete
          ? "Two keys.\nOne fix."
          : "Still in\nreview.";
    meaning.hidden = scene !== 1;
    map.hidden = scene !== 2;
    find("#turn span").textContent = [
      "Compare meanings",
      "Show both keys",
      "Wind it back",
    ][scene];
    open.textContent =
      scene === 2
        ? "Read " + example.title + " ↗"
        : example.number + "  /  " + example.title + " ↗";
    open.setAttribute("aria-label", "Read " + example.title);
    live.textContent = announce();
  }
  function settle() {
    cancelAnimationFrame(frame);
    frame = 0;
    strip?.dispose();
    strip = undefined;
    first.style.visibility = scene === 0 ? "visible" : "hidden";
    second.style.visibility = scene === 0 ? "hidden" : "visible";
    rotor.style.transform = "";
    rotor.style.removeProperty("--swing");
    stage.classList.remove("turning");
    paint?.(0);
  }
  function play(small = false) {
    if (media.matches || document.hidden) {
      settle();
      return;
    }
    const reverse = scene === 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.max(0.001, (now - start) * 0.001);
      if (t >= (small ? 0.84 : 2.2)) {
        settle();
        return;
      }
      paint?.(t, reverse ? -1 : 1, small);
      if (strip) {
        strip.draw(t);
        const impact = travel(t);
        const torque =
          Math.sin(t * 13) * Math.sin(Math.PI * Math.min(1, t / 2.2)) * 0.43;
        rotor.style.transform =
          "translateY(" +
          impact +
          "px) rotate(" +
          (torque + impact * 0.12) * (reverse ? -1 : 1) +
          "deg)";
        rotor.style.setProperty("--swing", String(Math.abs(impact) * 1.2 + 3));
      }
      frame = requestAnimationFrame(tick);
    };
    if (!small) {
      stage.classList.add("turning");
      strip = strips(
        reverse ? second : first,
        reverse ? first : second,
        reverse,
      );
      first.style.visibility = second.style.visibility = "hidden";
    }
    tick(start);
  }
  function go(event: Event) {
    // A rapid second press resolves the moving sign before revealing its keys.
    event.preventDefault();
    settle();
    scene = (scene + 1) % 3;
    view();
    if (scene !== 2) play();
    else if (!media.matches) play(true);
    else settle();
  }

  first.hidden = false;
  second.hidden = false;
  setup(example);
  const paint = theatre();
  settle();
  find("#staticGo").hidden = true;
  button.hidden = false;
  // Native anchors retain browser history and continue to work without scripts.
  document.querySelectorAll<HTMLAnchorElement>("a.try").forEach((a) => {
    const specimen = examples.find((x) => x.id === a.dataset.id);
    if (!specimen) return;
    a.hidden = false;
    a.addEventListener("click", () => {
      setup(specimen);
      scene = 0;
      settle();
      view();
      button.focus({ preventScroll: true });
    });
  });
  button.addEventListener("click", go);
  button.addEventListener("pointerenter", (e) => {
    if (!frame && e.pointerType === "mouse") play(true);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) settle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && frame) settle();
  });
  media.addEventListener("change", settle);
  window.addEventListener("pagehide", settle);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((items) => {
      if (!items[0].isIntersecting && frame) settle();
    });
    io.observe(stage);
  }
}
const examples: Specimen[] = JSON.parse(find("#examples").textContent || "[]");
if (examples.length) shop(examples);
