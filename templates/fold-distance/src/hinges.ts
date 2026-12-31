import { panels, chain } from "./plan.ts";
const byId = (s: string) => document.getElementById(s)!;
const controls = byId("controls");
const pick = (id: string) => byId(id) as HTMLSelectElement;
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
const tiny = matchMedia("(max-width:720px)");
if (controls && CSS.supports("transform-style", "preserve-3d")) {
  const first = pick("first"),
    last = pick("last"),
    fold = byId("fold"),
    compare = byId("compare"),
    map = byId("mount");
  const groups = JSON.parse(controls.dataset.groups!) as string[][];
  const indexed = (id: string) => {
    const node = byId("record-" + id);
    return {
      id,
      year: node.dataset.year!,
      name: node.querySelector("h3")!.textContent!,
      title: node.querySelector("h4")!.textContent!,
      context: node.querySelector(".context")!.textContent!,
      trade: node.querySelector(".trade")!.textContent!,
    };
  };
  let list = groups[0].map(indexed);
  let opened = false,
    a = 0,
    b = list.length - 1,
    order: number[] = [],
    left = 0,
    right = 0,
    progress = 0,
    anim = 0;
  const terrain = byId("terrain");
  let drag:
    | { id: number; x: number; at: number; sign: number; distance: number }
    | undefined;
  const stages: HTMLDivElement[] = [];
  function scene(t: number) {
    const count = order.length;
    const book = chain(count, left, right, t);
    const unit = map.clientWidth / (count * 0.975);
    const width = unit * count;
    const high = map.clientHeight;
    const texW = Math.max(width, high * 1.86);
    const texH = Math.max(high, width * 0.465);
    const texX = (width - texW) * 0.21;
    const texY = (high - texH) * 0.23;
    byId("terrain").classList.toggle(
      "notes",
      t > 0.84 &&
        count === 6 &&
        right - left === 5 &&
        [list[a], list[b]].every((e) => e.title.length <= 32),
    );
    const scale = tiny.matches ? 1.1 : 1.16;
    const factor =
      1 + (scale - 1) * t * Math.min(1, Math.max(0, right - left - 1) / 2);
    const center =
      (book.pieces.find((p) => p.index === left)!.x +
        book.pieces.find((p) => p.index === right)!.x +
        1) *
      0.5;
    const offset = book.width / 2 + (center - book.width / 2) * t * 0.24;
    const maxOffset = Math.max(
      0,
      (map.clientWidth * 0.495) / unit / factor - book.width / 2,
    );
    const origin =
      book.width / 2 +
      Math.max(-maxOffset, Math.min(maxOffset, offset - book.width / 2));
    const zoom = Math.min(
      factor,
      (0.98 * map.clientWidth) / (book.width * unit),
    );
    const tilt = -(tiny.matches ? 20 : 17) + (tiny.matches ? 13 : 10) * t;
    map.style.transform =
      "rotateX(" +
      tilt +
      "deg) scale3d(" +
      zoom +
      "," +
      zoom +
      "," +
      zoom +
      ")";
    terrain.style.setProperty(
      "--contact",
      String(Math.min(1, (book.width * zoom) / count)),
    );
    book.pieces.forEach((piece, i) => {
      const elem = stages[i],
        clip = piece.index > left && piece.index < right;
      const theta = piece.theta;
      elem.style.width = unit * piece.length + 0.43 + "px";
      elem.style.transform =
        "translate3d(" +
        (piece.x - origin) * unit +
        "px,0," +
        piece.z * unit +
        "px) rotateY(" +
        theta +
        "deg)";
      const incidence = Math.sin((Math.PI * theta) / 180);
      const occlusion = clip ? 0.29 * t * t : 0;
      elem.style.setProperty(
        "--shade",
        String(
          0.025 +
            (incidence > 0 ? 0.44 : 0.14) * Math.abs(incidence) +
            occlusion,
        ),
      );
      elem.style.setProperty("--edge", String(incidence > 0 ? 1 : -1));
      elem.style.setProperty("--valley", 3 + Math.abs(incidence) * 13 + "%");
      elem.style.setProperty(
        "--legible",
        String(clip ? Math.max(0, 1 - 2 * t) : 1),
      );
      elem.style.setProperty("--texture", texW + "px " + texH + "px");
      elem.style.setProperty(
        "--pos",
        texX - piece.start * unit + "px " + texY + "px",
      );
      elem.style.setProperty("--pin", String(1 + 0.12 * Math.sin(t * 3.142)));
    });
  }
  function label() {
    terrain.classList.toggle("direct", !reduce.matches && right - left > 1);
    const n = b - a - 1;
    fold.textContent = opened
      ? n
        ? "Unfold " + n + (n === 1 ? " record" : " records")
        : "Close comparison"
      : n
        ? "Fold the years between"
        : "Compare these notes";
    fold.setAttribute("aria-expanded", String(opened));
    byId("caption").textContent = opened
      ? n
        ? n +
          (n === 1 ? " record folded" : " records folded") +
          " between the pins. Inspect them below."
        : "No intervening records."
      : "Compare two dates. " +
        (list.length > 6 ? "The ridge samples six dates. " : "") +
        (reduce.matches || !n
          ? "The pins mark your selection."
          : "Drag the ridge inward or use the button.");
  }
  function prepare() {
    drag = undefined;
    opened = false;
    byId("top").classList.remove("folded");
    cancelAnimationFrame(anim);
    progress = 0;
    compare.hidden = true;
    a = +first.value;
    b = +last.value;
    byId("selection").textContent = first.selectedOptions[0].text + " → " + last.selectedOptions[0].text;
    for (const el of first.options) el.disabled = +el.value >= b;
    for (const el of last.options) el.disabled = +el.value <= a;
    order = panels(list.length, a, b);
    left = order.indexOf(a);
    right = order.indexOf(b);
    stages.length = 0;
    map.replaceChildren();
    chain(order.length, left, right, 0).pieces.forEach((piece) => {
      const elem = document.createElement("div");
      elem.className = "leaf";
      const ribbon = document.createElement("div");
      ribbon.className = "ribbon";
      const chosen = piece.index === left || piece.index === right;
      elem.classList.toggle("pinned", chosen);
      if (piece.start === piece.index)
        ribbon.textContent = list[order[piece.index]].year;
      if (chosen) ribbon.append(document.createElement("i"));
      elem.append(ribbon);
      map.append(elem);
      stages.push(elem);
    });
    scene(0);
    label();
  }
  function load() {
    list = groups[Number(pick("group")?.value ?? 0)].map(indexed);
    // With only one possible pair, the full selection below is sufficient.
    controls.classList.toggle("fixed-pair", list.length === 2);
    for (const select of [first, last]) {
      select.replaceChildren();
      list.forEach((e, i) =>
        select.add(new Option(e.year + " · " + e.name, String(i))),
      );
    }
    first.value = "0";
    last.value = String(list.length - 1);
    prepare();
  }
  function write() {
    const pair = byId("pair"),
      missing = byId("missing");
    pair.replaceChildren();
    missing.replaceChildren();
    for (const e of [list[a], list[b]]) {
      const margin = byId(e === list[a] ? "before" : "after");
      const stamp = document.createElement("span"),
        note = document.createElement("strong");
      stamp.textContent = e.year;
      note.textContent = e.title;
      margin.replaceChildren(stamp, note);
      const block = document.createElement("div");
      const title = document.createElement("h2"),
        intro = document.createElement("span");
      const body = document.createElement("p"),
        trade = document.createElement("p"),
        link = document.createElement("a");
      title.textContent = e.title;
      intro.textContent = e.year + " / " + e.name;
      body.textContent = e.context;
      trade.textContent = e.trade;
      link.href = "#case-" + e.id;
      link.textContent = "Read the decision";
      block.append(intro, title, body, trade, link);
      pair.append(block);
    }
    if (b - a > 1) {
      missing.append("Inside the fold ");
      for (const e of list.slice(a + 1, b)) {
        const a = document.createElement("a");
        a.href = "#case-" + e.id;
        a.textContent = e.year + " · " + e.name;
        missing.append(a);
      }
    }
  }
  function move() {
    cancelAnimationFrame(anim);
    const start = performance.now(),
      from = progress,
      to = Number(opened);
    const duration = 320 + 1130 * Math.abs(to - from);
    const frame = (now: number) => {
      const t = reduce.matches ? 1 : Math.min(1, (now - start) / duration);
      const u = 0.5 - 0.5 * Math.cos(Math.PI * t);
      progress =
        from +
        (to - from) *
          (u + 0.026 * Math.sin(3 * Math.PI * t) * Math.sin(Math.PI * t));
      scene(progress);
      if (t < 1) anim = requestAnimationFrame(frame);
    };
    frame(start);
  }
  controls.hidden = false;
  byId("terrain").classList.add("live");
  load();
  first.onchange = last.onchange = prepare;
  if (pick("group")) pick("group").onchange = load;
  function commit(value: boolean) {
    drag = undefined;
    opened = value;
    if (opened) write();
    compare.hidden = !opened;
    byId("top").classList.toggle("folded", opened);
    label();
    move();
  }
  fold.onclick = () => commit(!opened);
  terrain.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary || reduce.matches || right - left <= 1)
      return;
    const r = terrain.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      x: e.clientX,
      at: progress,
      sign: e.clientX < r.left + r.width * 0.5 ? 1 : -1,
      distance: r.width * 0.26,
    };
    terrain.setPointerCapture(e.pointerId);
    cancelAnimationFrame(anim);
  };
  terrain.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    progress = Math.min(
      1,
      Math.max(0, drag.at + (drag.sign * (e.clientX - drag.x)) / drag.distance),
    );
    scene(progress);
  };
  terrain.onpointerup = (e) => {
    if (drag?.id === e.pointerId) commit(progress >= 0.5);
  };
  terrain.onlostpointercapture = () => {
    if (drag) commit(opened);
  };
  if (typeof ResizeObserver !== "undefined")
    new ResizeObserver(() => scene(progress)).observe(map);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      drag = undefined;
      cancelAnimationFrame(anim);
      progress = Number(opened);
      scene(progress);
    }
  });
  reduce.addEventListener("change", () => {
    label();
    drag = undefined;
    move();
  });
}
