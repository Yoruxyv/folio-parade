export {};

const layouts = document.querySelectorAll<HTMLButtonElement>("#work button");
const editions = document.querySelector("#editions");
const jobs = [...(editions?.querySelectorAll("article") ?? [])];
const bar = document.querySelector("#work");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
for (const button of layouts) {
  button.addEventListener("click", () => {
    if (!editions || !bar || button.getAttribute("aria-pressed") === "true") return;
    for (const job of jobs) for (const animation of job.getAnimations()) animation.cancel();
    const line = bar.getBoundingClientRect().bottom;
    const visible = jobs.find((job) => job.getBoundingClientRect().bottom > line + 12);
    const before = jobs.map((job) => job.getBoundingClientRect().top);
    editions.classList.toggle("compact", button.id === "list");
    for (const option of layouts) option.setAttribute("aria-pressed", String(option === button));
    if (visible && before[jobs.indexOf(visible)] < line) {
      window.scrollBy({ top: visible.getBoundingClientRect().top - line, behavior: "instant" });
    }
    if (motion.matches) return;
    jobs.forEach((job, i) => {
      const after = job.getBoundingClientRect();
      const delta = before[i] - after.top;
      if (Math.abs(delta) < 1 || after.bottom < line || after.top > innerHeight) return;
      job.animate(
        [
          { translate: "0 " + Math.sign(delta) * Math.min(48, Math.abs(delta)) + "px" },
          { translate: "0 0" },
        ],
        { duration: 330, easing: "ease-out" },
      );
    });
  });
}

const controls = layouts[0]?.parentElement;
if (controls) controls.hidden = false;
for (const job of jobs) {
  const detail = job.querySelector(".inset");
  const main = job.querySelector<HTMLAnchorElement>(".bed a");
  if (!detail || !main) continue;
  const front = main.querySelector("img"),
    back = detail.querySelector("img");
  const caption = job.querySelector(".legend"),
    next = detail.querySelector("span");
  if (!front || !back || !caption || !next) continue;
  const switcher = document.createElement("button");
  switcher.className = "inset";
  switcher.append(back, next);
  const label = () => {
    switcher.setAttribute("aria-label", "Show " + next.textContent + " as main artwork");
    main.setAttribute("aria-label", "Open " + caption.textContent);
  };
  switcher.addEventListener("click", () => {
    [front.src, back.src] = [back.src, front.src];
    [front.alt, back.alt] = [back.alt, front.alt];
    [front.style.cssText, back.style.cssText] = [back.style.cssText, front.style.cssText];
    [caption.textContent, next.textContent] = [next.textContent, caption.textContent];
    main.href = front.src;
    label();
    if (!motion.matches) {
      for (const a of main.getAnimations()) a.cancel();
      main.animate(
        [
          { opacity: 0.68, transform: "translateY(5px) rotate(.7deg)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 300, easing: "ease-out" },
      );
    }
  });
  label();
  detail.replaceWith(switcher);
  // Keep the thumbnail beside its result, above the description on narrow windows.
  const mobile = matchMedia("(max-width:780px)");
  const place = () => {
    const focused = document.activeElement === switcher;
    if (mobile.matches) caption.after(switcher);
    else job.querySelector(".originals")?.before(switcher);
    if (focused) switcher.focus({ preventScroll: true });
  };
  if (mobile.matches) place();
  mobile.addEventListener("change", place);
}
// Sample the actual file once. Two rotated dot screens are multiplied over warm stock.
function separate(img: HTMLImageElement, canvas: HTMLCanvasElement): boolean {
  const scale = 144 / Math.max(img.naturalWidth, img.naturalHeight);
  const w = Math.max(1, Math.round(img.naturalWidth * scale)),
    h = Math.max(1, Math.round(img.naturalHeight * scale));
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d");
  if (!c) return false;
  c.drawImage(img, 0, 0, w, h);
  let pixels: ImageData["data"];
  try {
    pixels = c.getImageData(0, 0, w, h).data;
  } catch {
    return false;
  }
  // Inverse screen coordinates give constant work per output pixel.
  // No paths or temporary objects are built for individual ink dots.
  const width = (canvas.width = w * 6);
  const height = (canvas.height = h * 6);
  const film = c.createImageData(width, height),
    dst = film.data;
  const luminance = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const n = i * 4;
    luminance[i] =
      ((1 - (pixels[n] * 0.32 + pixels[n + 1] * 0.56 + pixels[n + 2] * 0.12) / 255) * pixels[n + 3]) /
      255;
  }
  const a = Math.cos(0.28),
    b = Math.sin(0.28);
  function coverage(x: number, y: number, amount: number) {
    const u = x * a - y * b,
      v = x * b + y * a;
    const dx = u - Math.round(u),
      dy = v - Math.round(v);
    return Math.min(1, Math.max(0, (amount * 0.47 - dx * dx - dy * dy) * 17));
  }
  for (let y = 0; y < height; y++) {
    const row = Math.floor(y / 6) * w;
    for (let x = 0; x < width; x++) {
      const v = y / 6,
        u = x / 6;
      const warm = coverage(
        u + 0.4,
        v,
        Math.min(1, luminance[row + Math.min(w - 1, Math.floor(u + 0.4))] * 1.96),
      );
      const cold = coverage(
        u - 0.4,
        -v,
        Math.max(0, (luminance[row + Math.max(0, Math.floor(u - 0.4))] - 0.36) * 1.52),
      );
      const i = (y * width + x) * 4;
      dst[i] = 255 - 229 * cold;
      dst[i + 1] = (243 - 164 * warm) * (1 - 0.82 * cold);
      dst[i + 2] = (209 - 188 * warm) * (1 - 0.23 * cold);
      dst[i + 3] = 255;
    }
  }
  c.putImageData(film, 0, 0);
  return true;
}
for (const plate of editions?.querySelectorAll(".print") ?? []) {
  const press = plate.querySelector<HTMLElement>(".press");
  if (!press) continue;
  const button = press.querySelector<HTMLButtonElement>(".pull"),
    range = press.querySelector("input"),
    roller = plate.querySelector<HTMLElement>(".rail i");
  const img = plate.querySelector<HTMLImageElement>(".bed img"),
    canvas = plate.querySelector("canvas");
  if (!button || !range || !roller || !img || !canvas) continue;
  let bedWidth = 0;
  new ResizeObserver(([entry]) => {
    bedWidth = entry.contentRect.width;
    if (!canvas.hidden) move(+range.value);
  }).observe(img);
  let frame = 0,
    target = 0;
  const ready = () => {
    if (!canvas.hidden) return true;
    if (!separate(img, canvas)) {
      press.hidden = true;
      return false;
    }
    canvas.hidden = false;
    return true;
  };
  const enable = () => {
    press.hidden = false;
    press.addEventListener("pointerenter", ready, { once: true });
    press.addEventListener("focusin", ready, { once: true });
  };
  if (img.naturalWidth) enable();
  else img.addEventListener("load", enable, { once: true });
  const move = (value: number) => {
    const v = Math.round(value);
    if (+range.value !== v) range.value = String(v);
    canvas.style.setProperty("--amount", value + "%");
    roller.style.transform = "translateX(calc(-50% + " + (bedWidth * value) / 100 + "px))";
    plate.classList.toggle("pressing", v > 0 && v < 100);
    const undo = v === 100;
    if (button.getAttribute("aria-pressed") !== String(undo)) {
      button.textContent = undo ? "Original" : "Pull proof";
      button.setAttribute("aria-pressed", String(undo));
    }
  };
  range.oninput = () => {
    cancelAnimationFrame(frame);
    target = +range.value;
    if (ready()) move(target);
  };
  button.onclick = () => {
    cancelAnimationFrame(frame);
    if (!ready()) return;
    const begin = performance.now(),
      start = +range.value,
      end = target === 100 ? 0 : 100;
    target = end;
    if (motion.matches) {
      move(end);
      return;
    }
    function crank(t: number) {
      const q = Math.max(0, Math.min(1, (t - begin) / (350 + Math.abs(end - start) * 10)));
      move(start + (end - start) * q * q * (3 - 2 * q));
      if (q < 1) frame = requestAnimationFrame(crank);
    }
    frame = requestAnimationFrame(crank);
  };
}
