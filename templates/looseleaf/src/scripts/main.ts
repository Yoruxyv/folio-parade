import { pencil } from "./pencil";
import { renderer } from "./renderer";

function select<T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error("Missing notebook element: " + selector);
  return el;
}
const folder = select(".folder");
const mainSheet = select(".record");
const views = select("#views");
const tabs = [...mainSheet.querySelectorAll<HTMLButtonElement>("nav button")];
const leaf = select<HTMLCanvasElement>("#leaf");
const main = select("main");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ramp = (v: number, a: number, b: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const rect = (el: Element) => el.getBoundingClientRect();
let page = 0,
  notebook = true;
const turn = document.querySelector<HTMLButtonElement>("#turn");
const sections = [...mainSheet.querySelectorAll("section")];

function layout() {
  main.className = notebook ? "book" + (page ? " verso" : "") : "resume-view";
  select("#book").setAttribute("aria-pressed", String(notebook));
  select("#resume").setAttribute("aria-pressed", String(!notebook));
  sections.forEach((el, i) => {
    el.hidden = notebook && page !== i;
  });
  tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === page)));
  if (turn) {
    turn.hidden = !notebook;
    turn.setAttribute("aria-label", "Turn to " + tabs[1 - page].textContent.trim());
  }
}

// Rasterize only text runs in the viewport and its overscan. Links, focus,
// screen readers and the PDF always use the single real HTML document.
function capture(node: HTMLElement, kind: "sheet" | "cv" | "back") {
  const { x, y, width: w, height } = rect(node);
  const h = Math.min(height, innerHeight * 1.55);
  const density = Math.min(1.65, Math.max(devicePixelRatio, 1.25), 1900 / Math.max(w, h));
  const texture = document.createElement("canvas");
  texture.width = Math.ceil(w * density);
  texture.height = Math.ceil(h * density);
  const pen = texture.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.scale(density, density);
  const ruled = kind === "sheet",
    cv = kind === "cv";
  pen.fillStyle = kind === "back" ? "#fffcf2" : cv ? "#fff" : "#fffef9";
  pen.fillRect(0, 0, w, h);
  if (ruled || kind === "back") {
    const margin = (parseFloat(getComputedStyle(mainSheet).getPropertyValue("--margin")) / 100) * w;
    pen.fillStyle = "#5d76a823";
    for (let i = 30; i < h; i += 31) pen.fillRect(0, i, w, 1);
    pen.fillStyle = ruled ? "#de5a6844" : "transparent";
    pen.fillRect(margin, 0, 1, h);
  }
  if (cv) {
    const top = rect(select(".paper", node));
    pen.fillStyle = "#1c42b3";
    pen.fillRect(top.x - x, top.y - y, top.width, 5);
    pen.fillStyle = "#bac4d8";
    for (const heading of node.querySelectorAll("section h2")) {
      const box = rect(heading);
      pen.fillRect(box.left - x, box.bottom - y - 1, box.width, 1);
    }
  }
  const text = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let part: Node | null;
  while ((part = text.nextNode())) {
    if (!(part instanceof Text) || !part.data.trim()) continue;
    const parent = part.parentElement;
    if (!parent) continue;
    const box = rect(parent);
    if (!box.height || box.top - y > h || parent.closest("svg")) continue;
    const css = getComputedStyle(parent);
    pen.fillStyle = css.color;
    pen.font = css.fontWeight + " " + css.fontSize + " " + css.fontFamily;
    pen.letterSpacing = css.letterSpacing === "normal" ? "0px" : css.letterSpacing;
    pen.textBaseline = "middle";
    let line: { text: string; x: number; y: number } | undefined;
    const flush = () => {
      if (line) pen.fillText(line.text, line.x, line.y);
    };
    for (const match of part.data.matchAll(/\S+/gu)) {
      range.setStart(part, match.index);
      range.setEnd(part, match.index + match[0].length);
      const r = range.getBoundingClientRect();
      if (!r.height || r.top - y > h) continue;
      let word = match[0];
      if (css.textTransform === "uppercase") word = word.toUpperCase();
      const baseline = r.y - y + r.height * 0.52;
      if (line && Math.abs(line.y - baseline) < 1 && r.x - x >= line.x) line.text += " " + word;
      else {
        flush();
        line = { text: word, x: r.x - x, y: baseline };
      }
    }
    flush();
  }

  const ink = ruled && node.querySelector(".ink");
  if (ink) {
    const r = rect(ink);
    pen.strokeStyle = "#1c42b3";
    pen.lineWidth = 2;
    pen.beginPath();
    const left = r.left - x,
      top = r.top - y;
    pen.moveTo(left, top + 10);
    pen.quadraticCurveTo(left + r.width * 0.6, top - 2, left + r.width, top + 3);
    pen.lineTo(left + r.width * 0.35, top + 10);
    pen.stroke();
  }
  return pen.getImageData(0, 0, texture.width, texture.height);
}

type Renderer = NonNullable<ReturnType<typeof renderer>>;
interface Drag {
  x: number;
  at: number;
  dx: number;
  t: number;
  v: number;
  pose?: (progress: number) => void;
  scheduled?: boolean;
}
interface Dimensions {
  cv: { dx: number; dy: number; w: number; h: number };
  paper?: { x: number; y: number };
  skills?: { x: number; y: number };
}

let sheet: Renderer | null = null,
  dimensions: Dimensions | null = null,
  prime = 0,
  drag: Drag | null = null,
  activeCopy: HTMLDivElement | null = null,
  playing = false,
  queued = false;
let staticOnly = false;
const { stop: putAway, underline } = pencil(main, reduce);
const mobile = () => innerWidth <= 760;
const cards = ["paper", "skills"] as const;
const prepare = () => {
  if (staticOnly || dimensions || reduce.matches || playing || document.hidden) return;
  sheet ??= renderer(leaf, () => {
    staticOnly = true;
    dimensions = null;
    finish();
    sheet = null;
  });
  if (!sheet) {
    staticOnly = true;
    return;
  }
  // Measure a detached copy at the real column width. No live selection,
  // print state or keyboard focus changes while we warm the textures.
  const mock = replicate();
  mock.style.cssText =
    "position:fixed;visibility:hidden;contain:layout style paint;left:0;top:0;width:" +
    main.clientWidth +
    "px;pointer-events:none";
  document.body.append(mock);
  try {
    const f = select(".folder", mock),
      record = select(".record", f),
      pages = [...record.querySelectorAll("section")];
    const show = (i: number) => pages.forEach((n, j) => (n.hidden = j !== i));
    mock.className = "book";
    f.style.removeProperty("--height");
    show(0);
    const height = Math.ceil(rect(record).height);
    if (!mobile()) {
      f.style.setProperty("--height", height + "px");
      folder.style.setProperty("--height", height + "px");
    } else folder.style.removeProperty("--height");
    const projects = capture(pages[0], "sheet");
    if (!projects) return;
    sheet.upload("projects", projects);
    if (pages.length > 1) {
      show(1);
      mock.classList.add("verso");
      const campus = capture(pages[1], "sheet");
      if (!campus) return;
      sheet.upload("campus", campus);
      const verso = capture(select("aside", f), "back");
      if (!verso) return;
      sheet.upload("verso", verso);
    }
    pages.forEach((n) => (n.hidden = false));
    mock.className = "resume-view";
    const cvTexture = capture(f, "cv");
    if (!cvTexture) return;
    // The flying cards carry this ink until they make contact with the page.
    const profileEnd =
      (rect(record).top - rect(f).top) /
      Math.min(innerHeight * 1.55, rect(f).height);
    sheet.upload("cv", cvTexture, profileEnd);
    const paper = rect(f);
    const measured: Dimensions = {
      cv: {
        dx: paper.left,
        dy: paper.top,
        w: paper.width,
        h: Math.min(innerHeight * 1.55, paper.height),
      },
    };
    for (const name of cards) {
      const el = f.querySelector("." + name);
      if (!el) continue;
      const r = rect(el);
      measured[name] = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    sheet.bind("projects", "projects", "cv");
    // Exercise the sampler before a real click, on a smaller patch
    // while the leaf is still invisible.
    sheet.render(0, 0, Math.min(450, innerWidth), 480, 0.4, true, 0.65);

    dimensions = measured;
  } finally {
    mock.remove();
  }
};
function replicate() {
  const holder = document.createElement("div");
  holder.inert = true;
  holder.setAttribute("aria-hidden", "true");
  holder.className = "book replica" + (page ? " verso" : "");
  holder.append(folder.cloneNode(true));
  holder.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  return holder;
}
function warm() {
  if (reduce.matches || dimensions || queued) return;
  queued = true;
  document.fonts.ready.then(() =>
    requestAnimationFrame(() => {
      queued = false;
      prepare();
    }),
  );
}
warm();
function motion() {
  if (reduce.matches) return null;
  if (!dimensions) prepare();
  return dimensions && sheet ? { dimensions, sheet } : null;
}
function finish() {
  putAway();
  cancelAnimationFrame(prime);
  playing = false;
  drag = null;
  sheet?.cancel();
  if (activeCopy) {
    document.body.append(leaf);
    activeCopy.remove();
    activeCopy = null;
  }
  main.style.removeProperty("visibility");
  leaf.style.removeProperty("z-index");

  leaf.hidden = true;
  layout();
}
function run(duration: number, paint: (progress: number, time: number) => void) {
  cancelAnimationFrame(prime);
  playing = true;
  let start: number | undefined;
  function tick(time: number) {
    start ??= time;
    const t = Math.max(0, Math.min(1, (time - start) / duration));
    if (t >= 1) {
      finish();
      return;
    }
    try {
      paint(t, time);
    } catch (e) {
      finish();
      throw e;
    }
    prime = requestAnimationFrame(tick);
  }
  prime = requestAnimationFrame(tick);
}
function startTurn(sheet: Renderer) {
  const { x, y, width: w, height: h } = rect(mainSheet);
  sheet.bind("projects", "verso", "cv", () => {
    // Under the leaf, the inside cover is always left and campus is right.
    main.className = "book";
    sections[0].hidden = true;
    sections[1].hidden = false;
    leaf.hidden = false;
  });
  playing = true;
  return (q: number) => {
    leaf.style.zIndex = q > 0.31 && q < 0.73 ? "8" : "5";
    sheet.render(x, y, w, Math.min(h, innerHeight * 1.55), q, false, Math.sin(PI * q));
  };
}
const PI = Math.PI;
function easeTurn(t: number) {
  return 0.5 - 0.5 * Math.cos(PI * t);
}
function changeTab(next: number) {
  if (next === page || !notebook) return;
  finish();
  const active = motion();
  if (!active) {
    page = next;
    layout();
    return;
  }
  const pose = startTurn(active.sheet);
  page = next;
  run(1080, (t) => {
    const q = easeTurn(t);
    pose(next ? q : 1 - q);
  });
}
function transfer(toBook: boolean) {
  if (toBook === notebook) return;
  finish();
  const active = scrollY > 70 ? null : motion();
  if (!active) {
    notebook = toBook;
    layout();
    return;
  }
  const { dimensions, sheet } = active;
  const base = rect(main);
  const copy = replicate();
  activeCopy = copy;
  copy.style.cssText = "width:" + base.width + "px;left:" + base.x + "px;top:" + base.y + "px";
  copy.style.visibility = "hidden";
  document.body.append(copy);
  copy.append(leaf);
  const sheets = copy.querySelectorAll("section");
  sheets.forEach((s, i) => (s.hidden = i !== page));
  const start = rect(select(".record", copy));
  const cv = dimensions.cv,
    endX = base.left + cv.dx,
    endY = base.top + cv.dy;
  const duration = mobile() ? 1510 : 1800;
  const tracks: Animation[] = [];
  const animate = (el: Element | null, keys: (Keyframe & { offset: number })[]) => {
    if (!el) return;
    const end = keys.at(-1);
    if (end && end.offset < 1) keys.push({ ...end, offset: 1 });
    // Hand transforms to the document timeline. The mesh shares its
    // first frame with the stationery, including for the return journey.
    tracks.push(el.animate(keys, { duration, fill: "both", direction: toBook ? "reverse" : "normal" }));
  };
  const part = (sel: string) => copy.querySelector(sel);
  if (page && !mobile()) {
    const reverse = document.createElement("div");
    reverse.className = "backing";
    select("aside", copy).prepend(reverse);
    animate(reverse, [
      { offset: 0.09, transform: "none" },
      { offset: 0.38, transform: "perspective(1180px) translateX(-13%) rotateY(-18deg) rotate(-6deg)" },
      { offset: 0.63, transform: "translateX(-190%) rotate(-17deg)" },
    ]);
  }
  // The wire halves unhook in a short travelling cascade, then the two
  // cloth-covered boards hinge down and move away from the loose sheets.
  copy.querySelectorAll(".rings span").forEach((ring, i) => {
    if (i * 54 > innerHeight + 80) return;
    const delay = 0.02 + i * 0.006;
    animate(ring, [
      { offset: delay, transform: "none" },
      { offset: delay + 0.095, transform: "translateY(-2px) rotate(-12deg) scaleX(.8)" },
      { offset: delay + 0.21, transform: "translateX(-26px) rotate(-47deg) scaleX(.4)" },
    ]);
  });
  animate(part(".binding"), [
    { opacity: 1, offset: 0.22 },
    { opacity: 0, transform: "translateY(30px)", offset: 0.39 },
  ]);
  copy.querySelectorAll<HTMLElement>(".cover i").forEach((board, i) => {
    const sign = i ? 1 : -1;
    board.style.transformOrigin = i ? "left center" : "right center";
    animate(board, [
      { offset: 0.16, transform: "none" },
      {
        offset: 0.58,
        transform:
          "perspective(1100px) translateX(" +
          sign * 72 +
          "%) rotateY(" +
          sign * 44 +
          "deg) rotate(" +
          sign * 7 +
          "deg)",
      },
      { offset: 0.8, transform: "translateX(" + sign * 190 + "%)" },
    ]);
  });
  animate(part("nav"), [
    { offset: 0.15, transform: "none" },
    { offset: 0.48, transform: "translate(120vw,22vh) rotate(18deg)" },
  ]);
  for (const sel of [".imprint", ".flight"]) {
    animate(part(sel), [
      { offset: 0.17, opacity: 1 },
      { offset: 0.36, opacity: 0, transform: "translate(-120px,20px) rotate(-12deg)" },
    ]);
  }
  animate(part(".pencil"), [
    { offset: 0.035 },
    { offset: 0.23, transform: "translate(-25px,13px) rotate(-8deg)" },
    { offset: 0.52, transform: "translate(-70vw,80px) rotate(15deg)" },
  ]);
  for (const sel of [".pin", ".clip", ".tape"])
    animate(part(sel), [
      { offset: 0.04, opacity: 1 },
      { offset: 0.175, transform: "translate(13px,-35px) rotate(-18deg) scale(1.18)", opacity: 1 },
      { offset: 0.28, transform: "translate(84px,-115px) rotate(-30deg)", opacity: 0 },
    ]);
  for (const name of cards) {
    const el = part("." + name);
    const dest = dimensions[name];
    if (!el || !dest) continue;
    const r = rect(el),
      sticky = name === "skills";
    const dx = base.left + dest.x - r.left - r.width / 2,
      dy = base.top + dest.y - r.top - r.height / 2;
    const move = (t: number, arc: number, angle: number, scale: number) =>
      "perspective(1100px) translate3d(" +
      dx * t +
      "px," +
      (dy * t - arc) +
      "px,0) rotateX(" +
      arc * 0.5 +
      "deg) rotateZ(" +
      angle +
      "deg) scale(" +
      scale +
      ")";
    const lag = sticky ? 0.065 : 0;
    animate(el, [
      { offset: 0.115 + lag, easing: "cubic-bezier(.32,0,.2,1)" },
      {
        offset: 0.38 + lag,
        transform: move(0.21, 47, sticky ? 12 : -9, 1.05),
        easing: "cubic-bezier(.38,0,.12,1)",
      },
      { offset: 0.676 + lag, transform: move(0.975, 6, sticky ? -2 : 1, 0.88), opacity: 1 },
      { offset: 0.717 + lag, transform: move(1, 0, 0, 0.84), opacity: 0 },
    ]);
  }
  notebook = toBook;
  // Keep the original readable until the worker supplies the first frame.
  let painted = false,
    contact = toBook;
  function showSheet() {
    main.style.visibility = contact ? "visible" : "hidden";
    leaf.hidden = contact;
  }
  sheet.bind(page ? "campus" : "projects", "projects", "cv", () => {
    painted = true;
    copy.style.visibility = "";
    layout();
    showSheet();
  });
  let started = false;
  run(duration, (t, time) => {
    if (!started) {
      for (const animation of tracks) animation.startTime = time;
      started = true;
    }
    const u = toBook ? 1 - t : t;
    const move = ramp(u, 0.17, 0.86),
      wave = Math.sin(PI * ramp(u, 0.07, 0.87));
    const settle = Math.sin(ramp(u, 0.74, 0.99) * 2 * PI) * (1 - ramp(u, 0.75, 1));
    const w = mix(start.width, cv.w, move),
      h = mix(Math.min(start.height, innerHeight * 1.55), cv.h, move);
    // Exchange the texture for the real type at rest. The HTML is already
    // laid out underneath, including long owner names and live links.
    contact = u >= 0.94;
    if (painted && leaf.hidden !== contact) showSheet();
    if (contact && painted) return;
    sheet.render(
      mix(start.x, endX, move) + wave * w * 0.05,
      mix(start.y, endY, move) - wave * 22 + settle * 5,
      w,
      h,
      move,
      true,
      wave + 0.025 * settle,
      u,
    );
  });
}
tabs.forEach((b, i) => (b.onclick = () => changeTab(i)));
if (turn) {
  let pulled = false;
  turn.onclick = (e) => {
    if (!pulled || !e.detail) changeTab(1 - page);
  };
  turn.onpointerdown = (e) => {
    pulled = false;
    if (e.button !== 0 || !e.isPrimary) return;
    finish();
    if (!motion()) return;
    turn.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, at: e.timeStamp, dx: 0, t: 0, v: 0 };
  };
  turn.onpointermove = (e) => {
    if (!drag || !sheet || !turn.hasPointerCapture(e.pointerId)) return;
    const dx = drag.x - e.clientX;
    if (!pulled && dx < 5) return;
    if (!pulled) {
      pulled = true;
      drag.pose = startTurn(sheet);
    }
    const w = mainSheet.clientWidth;
    drag.v = (dx - drag.dx) / Math.max(8, e.timeStamp - drag.at) / w;
    drag.at = e.timeStamp;
    drag.dx = dx;
    drag.t = Math.acos(1 - 2 * Math.max(0, Math.min(0.995, dx / (w * 1.12)))) / PI;
    if (!drag.scheduled) {
      drag.scheduled = true;
      prime = requestAnimationFrame(() => {
        if (!drag) return;
        drag.scheduled = false;
        drag.pose?.(page ? 1 - drag.t : drag.t);
      });
    }
  };
  turn.onpointerup = (e) => {
    if (!drag || !turn.hasPointerCapture(e.pointerId)) return;
    const { t, dx, v, pose } = drag;
    drag = null;
    if (!pose) return;
    const start = page ? 1 - t : t;
    if (dx / mainSheet.clientWidth + Math.max(-0.08, Math.min(0.08, v * 36)) > 0.32) page = 1 - page;
    run(340 + Math.abs(start - page) * 490, (t) => pose(mix(start, page, 1 - (1 - t) ** 3)));
  };
  turn.onpointercancel = finish;
}
select("#book").onclick = () => transfer(true);
select("#resume").onclick = () => transfer(false);
const shortcut = select(".find-work", main);
shortcut.onclick = () => {
  finish();
  page = 0;
  layout();
  const target = sections[0];
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: "instant", block: "start" });
  requestAnimationFrame(() => {
    if (notebook && page === 0 && !playing) underline();
  });
};
select("#print").onclick = () => {
  finish();
  window.print();
};
// Interrupt immediately, but avoid rasterizing all four sheets at every
// intermediate window size. A turn during the wait still prepares on demand.
let resizeWarmup: number | undefined;
window.addEventListener("resize", () => {
  finish();
  dimensions = null;
  clearTimeout(resizeWarmup);
  resizeWarmup = window.setTimeout(warm, 150);
});
window.addEventListener(
  "scroll",
  () => {
    if (playing) finish();
  },
  { passive: true },
);
window.addEventListener("pagehide", finish);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) finish();
  else warm();
});
reduce.addEventListener("change", () => {
  finish();
  warm();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" || (e.key === "Tab" && playing)) finish();
});
window.addEventListener("beforeprint", () => {
  finish();
  main.className = "resume-view";
});
window.addEventListener("afterprint", layout);

layout();
mainSheet.querySelector("nav")?.removeAttribute("hidden");
views.hidden = false;
shortcut.hidden = false;
select("#print").hidden = false;
