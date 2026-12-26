import { createModel } from "./geometry.js";
const find = (s) => document.querySelector(s);
const canvas = find("canvas");
const ctx = canvas.getContext("2d");
if (ctx) start(ctx);

function start(ctx) {
  let compact = innerWidth <= 780;
  let model = createModel(ctx, compact);
  const instrument = find("#instrument");
  const spin = find("#spin"),
    explore = find("#explore"),
    change = find("#change");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const records = [...document.querySelectorAll("#builds details")];
  const buttons = [...document.querySelectorAll("#layers button")];
  const sample = find("#sample"),
    interrupt = find("#interrupt"),
    trace = find("#trace");
  find(".brand").dataset.short = find(".brand").textContent.trim();
  const stage = find(".console"),
    identity = find(".identity"),
    story = find("#insight");
  const title = find("#project"),
    reading = find("#reading"),
    field = find("#field");
  const view = {
    phase: 0,
    tilt: 0.345,
    shape: 0,
    explode: 0,
    clock: 0,
    travel: 0,
    active: 0,
    project: 0,
    lenses: [1, 0, 0],
    heading: 0,
    queue: null,
  };
  let exchange = false;
  let index = -1,
    wave = false,
    paused = motion.matches,
    visible = false;
  let spinSpeed = 0;
  let previous = 0,
    frame = 0,
    drag = null;
  let startShape = 0,
    startExplode = 0,
    elapsed = 0;
  buttons.forEach((btn, i) => (btn.style.top = 50 + (i - 1) * 25.4 + "%"));
  function draw() {
    model(view);
  }
  const enter = (node, frames, ms, lag = 0) => {
    if (motion.matches || paused || !node) return;
    node.getAnimations().forEach((a) => a.cancel());
    node.animate(frames, {
      duration: ms,
      delay: lag,
      fill: "backwards",
      easing: "cubic-bezier(.19,.77,.25,1)",
    });
  };

  function settle() {
    view.explode = Number(index >= 0);
    view.shape = Number(wave);
    view.lenses.forEach((_, k) => (view.lenses[k] = Number(k === view.active)));
    spinSpeed = 0;
    view.travel = 0;
    view.heading = view.project * 0.004;
    if (view.queue && !view.queue.stalled) view.queue.progress = 1;
    draw();
  }
  function schedule() {
    if (!frame && visible && !paused && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const dt = previous ? Math.min(52, now - previous) : 16.67;
    if (!visible || paused || document.hidden) return;
    if (dt < 1000 / 60 - 1) return schedule();
    previous = now;
    elapsed += dt;
    view.clock += dt;
    view.travel = exchange ? Math.sin(Math.min(1, elapsed / 980) * Math.PI) ** 2 : 0;
    // Preserve angular continuity when switching between projects.
    view.heading += (view.project * 0.004 - view.heading) * (1 - Math.exp(-dt / 245));
    for (let k = 0; k < 3; k++) {
      const d = Number(k === view.active) - view.lenses[k];
      view.lenses[k] += Math.abs(d) < 0.0002 ? d : d * (1 - Math.exp(-dt / 142));
    }
    if (!drag) {
      spinSpeed *= Math.exp(-dt / 340);
      view.phase += dt * (spinSpeed + 0.000124 - 0.000061 * view.explode);
    }
    const s = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, elapsed / 1100));
    view.shape = startShape + (Number(wave) - startShape) * s;
    view.explode = startExplode + (Number(index >= 0) - startExplode) * Math.min(1, elapsed / 1310);
    if (view.queue && !view.queue.stalled && view.queue.progress < 1) {
      view.queue.progress = Math.min(1, view.queue.progress + dt / 1560);
      if (view.queue.progress === 1) trace.textContent = "Receipts 04, 05, 06 delivered in order";
    }
    draw();
    schedule();
  }
  function transition() {
    startShape = view.shape;
    startExplode = view.explode;
    elapsed = 0;
    if (paused) settle();
    else schedule();
  }
  function playback() {
    spin.textContent = paused ? "Play" : "Pause";
    spin.hidden = false;
    if (paused) {
      stage.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      find(".brand")
        .getAnimations()
        .forEach((a) => a.cancel());
      cancelAnimationFrame(frame);
      frame = 0;
      if (view.queue && !view.queue.stalled && view.queue.progress < 1)
        trace.textContent = "Receipts 04, 05, 06 delivered in order";
      settle();
    } else {
      startExplode = view.explode;
      startShape = view.shape;
      elapsed = 1310;
      schedule();
    }
  }
  spin.onclick = () => {
    paused = !paused;
    playback();
  };
  motion.addEventListener("change", () => {
    paused = motion.matches;
    playback();
  });
  function layer(i, redraw = true) {
    view.active = i;
    if (paused) view.lenses.forEach((_, k) => (view.lenses[k] = Number(k === i)));
    const record = records[index];
    const insight = record.querySelectorAll("p")[i].cloneNode(true);
    insight.querySelector("small")?.remove();
    buttons.forEach((btn, j) => btn.setAttribute("aria-pressed", String(i === j)));
    const title = record.querySelector("h3").textContent.trim();
    field.textContent = "0" + (i + 1) + " / " + ["Brief", "Constraint", "Outcome"][i];
    enter(
      reading,
      [
        { transform: "translateY(15px)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      410,
    );
    enter(
      field,
      [
        { transform: "translateX(-12px)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      580,
    );
    find("#reading").textContent = insight.textContent.trim();
    canvas.setAttribute(
      "aria-label",
      title + ", three illustrative layers. Selected " + ["brief", "constraint", "outcome"][i] + ".",
    );
    if (redraw && paused) draw();
  }
  // Carry the identity up into the masthead as the project takes its place.
  // The transient lettering is inert. The single HTML heading stays intact.
  function liftName(y) {
    if (paused || motion.matches || y < 0) return;
    const source = find("h1"),
      r = source.getBoundingClientRect(),
      target = find(".brand").getBoundingClientRect();
    const font = getComputedStyle(source);
    const ghost = document.createElement("div");
    ghost.className = "outgoing";
    ghost.setAttribute("aria-hidden", "true");
    ghost.inert = true;
    ghost.replaceChildren(...[...source.childNodes].map((n) => n.cloneNode(true)));
    Object.assign(ghost.style, {
      top: r.y - y + "px",
      width: r.width + "px",
      fontSize: font.fontSize,
      lineHeight: font.lineHeight,
      letterSpacing: font.letterSpacing,
    });
    stage.append(ghost);
    const flight = ghost.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: "translate(" + (target.x - r.x) + "px," + (target.y - r.y) + "px) scale(.1)",
          opacity: 0,
        },
      ],
      { duration: 485, easing: "cubic-bezier(.24,.68,.28,1)" },
    );
    flight.onfinish = flight.oncancel = () => ghost.remove();
  }
  function select(next) {
    if (index === next) return;
    const opening = index < 0;
    index = next;
    const open = index >= 0;
    const record = records[index];
    exchange = !opening && open;
    if (opening) liftName(stage.getBoundingClientRect().top);
    const nextButton = find("#next");
    if (nextButton) nextButton.hidden = !open;
    const name = find("h1").textContent.trim();
    const brand = find(".brand");
    brand.textContent = open ? name : "" + brand.dataset.short;
    stage.classList.toggle("open", open);
    identity.hidden = open;
    story.hidden = find("#layers").hidden = !open;
    explore.innerHTML = open
      ? 'Reassemble <span aria-hidden="true">↙</span>'
      : 'Explore build <span aria-hidden="true">↗</span>';
    explore.setAttribute("aria-expanded", String(open));
    change.hidden = open;
    if (open) {
      const projectTitle = record.querySelector("h3").textContent.trim();
      title.textContent = projectTitle;
      title.classList.toggle(
        "long",
        projectTitle.length > 15 || projectTitle.split(/\s+/).some((word) => word.length > 10),
      );
      find("#number").textContent = "Build " + String(index + 1).padStart(2, "0");
      find("#year").textContent = " / " + record.querySelector("summary span:last-child").textContent;
      find(".stack").textContent = record.querySelector("summary span:nth-of-type(2)").textContent;
      find(".references").replaceChildren(
        ...[...record.querySelectorAll("a:not(.inspect)")].map((a) => a.cloneNode(true)),
      );
    }
    if (opening) enter(story, [{ opacity: 0 }, { opacity: 1 }], 260, 125);
    const incoming = open ? title : find("h1");
    enter(
      incoming,
      [
        { transform: "translate(-.17em,.32em) rotate(-4deg) scale(.84)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      730,
      opening ? 145 : 20,
    );
    enter(
      open ? find(".stack") : find(".bio"),
      [
        { opacity: 0, transform: "translateY(17px)" },
        { opacity: 1, transform: "none" },
      ],
      560,
      210,
    );
    if (opening || !open)
      enter(
        brand,
        [
          { transform: "translateY(15px)", opacity: 0 },
          { transform: "translateY(0)", opacity: 1 },
        ],
        550,
        opening ? 235 : 0,
      );
    enter(
      find(".orbit"),
      [
        { transform: "translate(-50%,-50%) scale(.8) rotate(-26deg)", opacity: 0.2 },
        { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 1 },
      ],
      1140,
    );
    if (open) {
      buttons.forEach((btn, i) =>
        enter(
          btn,
          [
            { opacity: 0, transform: "translate(-18px,-50%)" },
            { opacity: 1, transform: "translate(0,-50%)" },
          ],
          490,
          opening ? 680 + i * 103 : 100 * i,
        ),
      );
    }
    find(".mark span:last-child").textContent = open ? "Tap a ring · drag to rotate" : "Drag to rotate";
    find("#mode").textContent = open
      ? "BUILD / " + String(index + 1).padStart(2, "0")
      : wave
        ? "02 / WAVE"
        : "01 / KNOT";
    const example = record?.dataset.example === "receipt-queue";
    sample.hidden = !example;
    view.queue = null;
    if (example) {
      interrupt.textContent = "Cut link";
      trace.textContent = "Sample queue · 3 acknowledged";
    }
    if (open) {
      const seed = record.querySelector("summary").textContent.trim();
      view.project = [...seed].reduce((v, ch) => (v * 31 + ch.codePointAt(0)) % 997, 0);
      layer(0, false);
    } else {
      canvas.setAttribute(
        "aria-label",
        wave ? "Three ribbed arcs forming a wave" : "Three ribbed arcs forming a knot",
      );
    }
    enter(
      find(".actions"),
      [{ transform: "translateY(" + (open ? 33 : -33) + "px)" }, { transform: "none" }],
      780,
    );
    transition();
  }
  function openBuild(i, inspect = false) {
    const needsScroll = stage.getBoundingClientRect().top < -30 || (i >= 0 && compact && scrollY > 4);
    records.forEach((el, n) => {
      el.open = i === n;
    });
    select(i);
    // Keyboard focus can still be scrolling the log into view. Direct
    // inspection must bring the newly focused title and diagram together.
    if (inspect) title.focus({ preventScroll: true });
    if (inspect || needsScroll)
      stage.scrollIntoView({ block: "start", behavior: paused ? "instant" : "smooth" });
  }
  // The native project log is a complete reading path. Opening a
  // disclosure must never move the reader or swap out the introduction.
  records.forEach((record, i) => {
    const link = record.querySelector(".inspect");
    link.hidden = false;
    link.onclick = (event) => {
      event.preventDefault();
      openBuild(i, true);
    };
  });
  explore.onclick = () => openBuild(index < 0 ? 0 : -1);
  if (find("#next")) find("#next").onclick = () => openBuild((index + 1) % records.length);
  buttons.forEach((button, i) => (button.onclick = () => layer(i)));
  interrupt.onclick = () => {
    const stalled = !view.queue?.stalled;
    view.queue = { stalled, progress: paused && !stalled ? 1 : 0 };
    interrupt.textContent = stalled ? "Restore link" : "Cut link";
    trace.textContent = stalled
      ? "Link down · 04, 05, 06 held locally"
      : paused
        ? "Receipts 04, 05, 06 delivered in order"
        : "Replaying 04 → 05 → 06";
    layer(stalled ? 1 : 2);
  };
  change.onclick = () => {
    wave = !wave;
    find("#mode").textContent = wave ? "02 / WAVE" : "01 / KNOT";
    canvas.setAttribute(
      "aria-label",
      wave ? "Three ribbed arcs forming a wave" : "Three ribbed arcs forming a knot",
    );
    transition();
  };
  document.querySelectorAll(".tilt button").forEach((b, i) => {
    b.onclick = () => {
      view.phase += i ? 0.53 : -0.53;
      draw();
    };
  });
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    spinSpeed = 0;
    drag = {
      stamp: e.timeStamp,
      prev: e.clientX,
      x: e.clientX,
      y: e.clientY,
      phase: view.phase,
      tilt: view.tilt,
    };
  };
  canvas.onpointermove = (e) => {
    if (!drag || !canvas.hasPointerCapture(e.pointerId)) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
    drag.moved = true;
    if (!paused) {
      const pace = ((e.clientX - drag.prev) * 0.012) / Math.max(10, e.timeStamp - drag.stamp);
      spinSpeed = Math.max(-0.004, Math.min(0.004, 0.58 * spinSpeed + 0.42 * pace));
    }
    drag.prev = e.clientX;
    drag.stamp = e.timeStamp;
    view.phase = drag.phase + (e.clientX - drag.x) * 0.012;
    view.tilt = Math.max(-1.2, Math.min(1.2, drag.tilt + (e.clientY - drag.y) * 0.008));
    if (paused) draw();
  };
  canvas.onpointerup = (e) => {
    if (drag && e.timeStamp - drag.stamp > 95) spinSpeed = 0;
    if (!drag || drag.moved || index < 0 || !canvas.hasPointerCapture(e.pointerId)) return;
    const rect = canvas.getBoundingClientRect();
    const part = model.pick((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    if (part >= 0) layer(part);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && index >= 0 && !find("#builds").contains(e.target)) {
      openBuild(-1);
      explore.focus({ preventScroll: true });
    }
  });
  canvas.onlostpointercapture = () => (drag = null);
  new ResizeObserver(() => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    if (compact !== innerWidth <= 780) {
      compact = innerWidth <= 780;
      model = createModel(ctx, compact);
    }
    const density = Math.min(devicePixelRatio, 1.38, 850 / canvas.clientWidth);
    const width = Math.round(canvas.clientWidth * density),
      height = Math.round(canvas.clientHeight * density);
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frame);
      previous = frame = 0;
    }
    schedule();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => {
    previous = 0;
    schedule();
  });
  instrument.hidden = false;
  find(".actions").hidden = false;
  playback();
}
