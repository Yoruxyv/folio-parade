import { pose, passDuration } from "./gestures.ts";
import { two, type handoff } from "./record.ts";

const get = (id: string) => document.getElementById(id)!;
const opening = document.querySelector<HTMLElement>(".opening")!;
const stages: ReturnType<typeof handoff> = JSON.parse(
  opening.dataset.frames || "[]",
);

function animate() {
  const button = get("exchange");
  const replay = get("restart");
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const svg = get("print");
  const plates = new Map(
    [...svg.querySelectorAll("[id]")].map((part) => [part.id, part]),
  );
  const attr = (id: string, name: string, value: string | number) =>
    plates.get(id)?.setAttribute(name, String(value));
  const move = (id: string, transform: string) =>
    attr(id, "transform", transform);
  const turn = (id: string, angle: number, x: number, y: number) =>
    move(id, "rotate(" + angle.toFixed(2) + " " + x + " " + y + ")");
  let stage = 0;
  let active = 0,
    start = 0,
    previous = 0,
    auto = false,
    still = false,
    cue = -1;
  let frame = 0,
    timer = 0;
  const title = document.querySelector("h1")!;

  function read(index: number) {
    if (cue === index) return;
    cue = index;
    const state = stages[index];
    get("caption").textContent = state.caption;
    get("explanation").textContent = state.explanation;
    get("title").textContent = state.headline;
    get("word").textContent = state.emphasis;
    title.dataset.tone = state.tone;
    title.dataset.return = String(index > 0 && index % 2 === 0);
    title.classList.toggle(
      "long-title",
      state.headline.length + state.emphasis.length > 23,
    );
    get("step").textContent = two(index + 1) + " / " + two(stages.length);
    get("role").textContent = state.actor + " · " + state.role;
    get("who").textContent = state.actor + " · " + state.role + ". ";
    const seal =
      state.seal.length <= 7
        ? state.seal
        : state.tone === "fixed"
          ? "DONE"
          : two(index + 1);
    attr("stock", "fill", state.tone === "test" ? "#f7bdcd" : "#ffdd31");
    attr(
      "seal-main",
      "font-size",
      Math.min(55, 222 / Math.max(1, seal.length)),
    );
    get("seal-top").textContent =
      state.tone === "test"
        ? "TEST"
        : state.tone === "fixed"
          ? "CHECK"
          : "PATCH";
    get("seal-main").textContent = seal;
    button.textContent =
      index === stages.length - 1
        ? "View contributions"
        : state.next || "Pass it on";
  }

  function draw(progress: number) {
    const goingBack = stage % 2 === 0;
    const u = goingBack ? 1 - progress : progress;
    const { sender, recipient, seal } = pose(u);
    const [x, y, angle, spread] = sender,
      [rx, ry, bank, curl] = recipient;
    const left =
      "translate(" + x + " " + y + ") rotate(" + angle + " 1000 344)";
    const right =
      "translate(" + rx + " " + ry + ") rotate(" + bank + " 1324 428)";
    move("warm-back", left);
    move("warm-grip", left);
    move("cool-back", right);
    move("cool-grip", right);
    const pinch = Math.exp(-((u - 0.5) ** 2) / 0.004);
    const drag = Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * u);
    turn("a-sleeve", -angle * 0.75, 406, 278);
    turn("a-middle", -7.2 * spread - 3.8 * drag, 696, 133);
    turn("a-index", -5.4 * spread, 706, 146);
    turn("a-tip", -8.5 * spread + 4.1 * pinch, 869, 187);
    turn("a-grab", 3.9 * spread, 590, 328);
    turn("a-thumb", 6.3 * spread - 2.35 * pinch, 754, 344);
    turn("b-sleeve", -bank * 0.75, 1688, 467);
    turn("b-thumb", 6.8 * curl, 1493, 405);
    turn("b-ring", 4.3 * curl + 3.9 * drag, 1219, 568);
    turn("b-middle", 4.5 * curl, 1268, 576);
    turn("b-finger", 3.7 * curl, 1392, 570);
    turn("b-tip", 7.9 * curl - 2.68 * pinch, 1250, 515);

    const [cx, cy, rotation, bend] = seal;
    const strike = Math.max(0, 1 - Math.abs((progress - 0.8) / 0.053));
    const pop = Math.max(0, 1 - Math.abs((progress - 0.715) / 0.085));
    const ink = Math.min(1, Math.max(0, (progress - 0.75) * 4));
    // The stock flexes around the print as pressure transfers. Only the
    // small embossed type changes, so the test travels with the same token.
    move(
      "token",
      "translate(" +
        cx +
        " " +
        cy +
        ") rotate(" +
        (rotation +
          (goingBack && stage > 0 ? Math.sin(progress * Math.PI) * 14 : 0)) +
        ")",
    );
    move(
      "shade",
      "translate(" +
        (3 + bend * 7) +
        " " +
        (9 + bend * 11 - strike * 4) +
        ") scale(" +
        (1 - bend * 0.16) +
        " 1)",
    );
    move(
      "paper",
      "skewY(" +
        -bend * 12 +
        ") scale(" +
        (1 - bend * 0.16 + strike * 0.055) +
        " " +
        (1 - strike * 0.072) +
        ")",
    );
    // The failing observation stays attached to the patch on its return.
    const received = stages[stage]?.tone === "test";
    const carrying = stages[stage - 1]?.tone === "test";
    const amount = received
      ? Math.min(1, ink * 3)
      : carrying
        ? 1 - Math.min(1, ink * 2.8)
        : 0;
    attr("stub", "opacity", amount);
    move(
      "stub",
      "rotate(" +
        (-151 + drag * 16 + strike * 7) +
        ") translate(0 " +
        (10 + 111 * amount) +
        ")",
    );
    attr(
      "register",
      "opacity",
      received ? Math.min(1, ink * 4) * 0.84 : carrying ? amount * 0.84 : 0,
    );
    move(
      "register",
      "translate(" + (3 + strike * 6) + " " + (2 - strike * 7) + ")",
    );
    attr("crease", "opacity", bend);
    move(
      "ink",
      "scale(" +
        (1 + pop * 0.46 - strike * 0.08) +
        ") rotate(" +
        pop * -11 +
        ")",
    );
    attr("ink", "opacity", 1 - 0.95 * pop);
    move("rays", "scale(" + (0.66 + ink * 0.63) + ")");
    attr("rays", "opacity", Math.sin(Math.PI * ink));
    const arc =
      stage < 2 ? 0 : goingBack ? Math.max(0, (progress - 0.36) / 0.55) : 1;
    attr("arc", "stroke-dashoffset", Math.max(0, 1 - arc));
    attr(
      "return-mark",
      "opacity",
      goingBack ? Math.min(1, arc * 4) : Math.max(0, 1 - progress * 5),
    );
    attr("tip", "opacity", Math.max(0, (arc - 0.86) / 0.14));
    if (progress >= 0.715) read(stage);
  }

  function stopFrame() {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    active = 0;
    frame = timer = 0;
  }
  function stopAuto() {
    auto = still = false;
    replay.style.visibility = stage ? "visible" : "hidden";
    replay.textContent = quiet.matches ? "Start over" : "Replay";
  }
  function rest() {
    stopFrame();
    draw(1);
    if (auto) {
      if (stage === stages.length - 1) stopAuto();
      else timer = window.setTimeout(advance, 1900);
    }
  }
  function sample(time: number) {
    if (!active || still || document.hidden) return;
    const t = Math.min(1, Math.max(0, (time - start) / passDuration));
    if (t === 1) rest();
    else {
      draw(t);
      frame = requestAnimationFrame(sample);
    }
  }
  function advance() {
    stopFrame();
    if (stage >= stages.length - 1) {
      location.hash = "credits";
      get("credits").focus({ preventScroll: true });
      return;
    }
    stage++;
    replay.style.visibility = "visible";
    if (quiet.matches) rest();
    else {
      start = performance.now();
      active = 1;
      frame = requestAnimationFrame(sample);
    }
  }

  button.addEventListener("click", () => {
    stopAuto();
    if (active) {
      const stillChanging = cue !== stage;
      rest();
      if (stillChanging) return;
    }
    advance();
  });
  replay.addEventListener("click", () => {
    if (auto) {
      if (still) {
        still = false;
        replay.textContent = "Pause";
        if (active) {
          start += performance.now() - previous;
          frame = requestAnimationFrame(sample);
        } else advance();
      } else {
        still = true;
        previous = performance.now();
        replay.textContent = "Resume";
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
      }
      return;
    }
    stage = 0;
    rest();
    if (quiet.matches) {
      stopAuto();
      button.focus({ preventScroll: true });
    } else {
      auto = true;
      replay.textContent = "Pause";
      timer = window.setTimeout(advance, 670);
    }
  });
  function settle() {
    stopAuto();
    rest();
  }
  quiet.addEventListener("change", settle);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) settle();
  });
  window.addEventListener("pagehide", settle);
  if ("IntersectionObserver" in window)
    new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting && (active || auto)) settle();
    }).observe(opening);

  settle();
  document.querySelector<HTMLElement>(".fallback")!.hidden = true;
  button.hidden = replay.hidden = false;
}

if (stages.length > 1) animate();
