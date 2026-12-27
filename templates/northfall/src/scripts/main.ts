export {};

document.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((trigger) => {
  const id = trigger.dataset.open;
  if (!id || typeof HTMLDialogElement === "undefined") return;
  const panel = document.getElementById(id);
  if (!(panel instanceof HTMLDialogElement) || typeof panel.showModal !== "function") return;
  trigger.hidden = false;
  const original = trigger.closest("article")?.querySelector<HTMLAnchorElement>(".original");
  if (original) original.hidden = true;
  trigger.addEventListener("click", () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
});
document.querySelectorAll("dialog").forEach((panel) => {
  panel.querySelector("[data-close]")?.addEventListener("click", () => panel.close());
  panel.addEventListener("click", (event) => {
    const b = panel.getBoundingClientRect();
    if (
      event.target === panel &&
      (event.clientX < b.left ||
        event.clientX > b.right ||
        event.clientY < b.top ||
        event.clientY > b.bottom)
    )
      panel.close();
  });
});

const frames = [...document.querySelectorAll("article")].flatMap((frame) => {
  const image = frame.querySelector<HTMLImageElement>(".panorama");
  const mount = image?.parentElement;
  const glass = frame.querySelector<HTMLElement>(".glass");
  const optic = frame.querySelector<HTMLElement>(".optic");
  const utilities = frame.querySelector(".utilities");
  if (!image || !mount || !glass || !optic || !utilities) return [];
  return [{ frame, image, mount, glass, optic, utilities }];
});
if (frames.length) develop();

function develop() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.querySelector<HTMLElement>(".stage");
  const strip = document.querySelector<HTMLElement>(".thumbs");
  const settings = document.querySelector<HTMLElement>(".settings");
  const toggle = settings?.querySelector<HTMLButtonElement>("#loupe");
  const zoom = settings?.querySelector("input");
  const label = zoom?.parentElement;
  const output = settings?.querySelector("output");
  if (!stage || !settings || !toggle || !zoom || !label) return;
  const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
  let lastChange = -Infinity;
  let index = 0,
    shutter: (() => void) | null = null,
    held = false;
  const optics = frames.map(({ frame, image, glass, mount, optic }, i) => {
    frame.hidden = i !== 0;
    const [horizontal, vertical] = image.style
      .getPropertyValue("--subject")
      .trim()
      .split(/\s+/)
      .map(parseFloat);
    let x = Number.isFinite(horizontal) ? clamp(horizontal / 100, 0, 1) : 0.5;
    let y = Number.isFinite(vertical) ? clamp(vertical / 100, 0, 1) : 0.5;
    let width = 0, height = 0, X = 0, Y = 0, r = 0, R = 0;
    const position = () => {
      const z = zoom.valueAsNumber / 10,
        px = x * width,
        py = y * height;
      const left = clamp(px + X - r, 1, mount.clientWidth - 2 * r - 1);
      const top = clamp(py + Y - r, -2, mount.clientHeight - 2 * r + 2);
      glass.style.transform = "translate3d(" + left + "px," + top + "px,0)";
      optic.style.backgroundPosition = R - px * z + "px " + (R - py * z) + "px";
    };
    const measure = () => {
      if (frame.hidden) return;
      if (!image.naturalWidth || !image.width || !image.height) {
        settings.hidden = true;
        glass.hidden = true;
        return;
      }
      const ratio = Math.min(image.width / image.naturalWidth, image.height / image.naturalHeight);
      width = ratio * image.naturalWidth;
      height = ratio * image.naturalHeight;
      // The same source serves the print and the lens. Limit the zoom to native pixels.
      const limit = Math.min(45, Math.floor(10 / (ratio * (devicePixelRatio || 1))));
      settings.hidden = limit < 12;
      if (settings.hidden) toggle.setAttribute("aria-pressed", "false");
      const active = toggle.getAttribute("aria-pressed") === "true";
      glass.hidden = !active;
      label.hidden = zoom.disabled = !active;
      if (settings.hidden) return;
      zoom.max = String(limit);
      zoom.value = String(Math.min(limit, preferred));
      const value = (zoom.valueAsNumber / 10).toFixed(1) + "×";
      zoom.setAttribute("aria-valuetext", value);
      if (output && output.textContent !== value) output.textContent = value;
      if (!active) return;
      X = (image.width - width) / 2;
      Y = (image.height - height) / 2;
      glass.style.setProperty("--diameter", Math.max(60, mount.clientHeight - 10) + "px");
      r = glass.offsetWidth / 2;
      R = optic.offsetWidth / 2;
      optic.style.backgroundImage = "url(" + JSON.stringify(image.src) + ")";
      const z = zoom.valueAsNumber / 10;
      optic.style.backgroundSize = width * z + "px " + height * z + "px";
      position();
    };
    image.addEventListener("load", measure);
    new ResizeObserver(measure).observe(mount);
    glass.addEventListener("keydown", (e) => {
      const i = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].indexOf(e.key);
      if (i < 0) return;
      e.stopPropagation();
      e.preventDefault();
      x = clamp(x + [-0.035, 0, 0.035, 0][i], 0, 1);
      y = clamp(y + [0, -0.05, 0, 0.05][i], 0, 1);
      position();
    });
    function aim(e: PointerEvent) {
      const b = mount.getBoundingClientRect();
      x = clamp((e.clientX - b.left - X) / width, 0, 1);
      y = clamp((e.clientY - b.top - Y) / height, 0, 1);
      position();
    }
    mount.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      if (glass.hidden) return;
      // Keep native image selection from tinting the print during a drag.
      e.preventDefault();
      glass.focus({ preventScroll: true });
      held = true;
      mount.setPointerCapture(e.pointerId);
      aim(e);
    };
    mount.onpointermove = (e) => {
      if (held && mount.hasPointerCapture(e.pointerId)) aim(e);
    };
    mount.onlostpointercapture = () => (held = false);
    return { measure, mount, glass };
  });
  let preferred = zoom.valueAsNumber;
  // Browser zoom and changing displays can alter device scale without resizing the print.
  function watchScale() {
    matchMedia("(resolution: " + devicePixelRatio + "dppx)").addEventListener(
      "change",
      () => {
        optics[index].measure();
        watchScale();
      },
      { once: true },
    );
  }
  watchScale();
  toggle.onclick = () => {
    const lens = optics[index],
      enable = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(enable));
    zoom.disabled = !enable;
    label.hidden = !enable;
    lens.measure();
    if (enable && !reduce.matches)
      lens.glass.animate(
        [
          { scale: "1.45", opacity: 0 },
          { scale: "1", opacity: 1 },
        ],
        { duration: 380, easing: "cubic-bezier(.2,.75,.24,1.15)" },
      );
  };
  zoom.oninput = () => {
    preferred = zoom.valueAsNumber;
    optics[index].measure();
  };
  const thumbs = strip
    ? frames.map(({ frame, image: source }, i) => {
        const btn = document.createElement("button"),
          image = document.importNode(source, false);
        image.alt = "";
        image.style.objectPosition = "var(--subject,50%)";
        image.className = "";
        btn.append(image);
        const title = frame.querySelector("h2")?.textContent.trim() || source.alt;
        btn.setAttribute("aria-label", "Show " + title);
        btn.onclick = () => show(i);
        strip.append(btn);
        return btn;
      })
    : [];
  const rail = strip?.closest<HTMLElement>(".rail");
  if (rail) rail.hidden = false;
  const select = (i: number) => {
    index = i;
    frames.forEach(({ frame }, j) => {
      frame.hidden = j !== i;
      thumbs[j]?.setAttribute("aria-pressed", String(i === j));
    });
    frames[i].utilities.append(settings);
    optics[i].measure();
    if (!strip) return;
    const selected = thumbs[i],
      dx = selected.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    if (dx < 0 || dx + selected.offsetWidth > strip.clientWidth)
      strip.scrollLeft += dx - (strip.clientWidth - selected.offsetWidth) / 2;
    const pad = (n: number) => String(n).padStart(2, "0");
    const counter = document.querySelector("#position");
    if (counter) counter.textContent = pad(i + 1) + " / " + pad(frames.length);
  };
  // Each blade slides tangentially to the current aperture. The receiving
  // photograph replaces the old one only when the gate is fully covered.
  function show(n: number) {
    const next = (n + frames.length) % frames.length;
    shutter?.();
    if (next === index) return;
    const now = performance.now();
    const rapid = now - lastChange < 440;
    lastChange = now;
    frames.forEach(({ frame }) =>
      frame.querySelector(".caption")?.getAnimations().forEach((a) => a.cancel()),
    );
    if (rapid || reduce.matches) {
      select(next);
      return;
    }
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      select(next);
      return;
    }
    canvas.className = "curtain";
    // A portrait and a panorama need different gates to keep the iris round.
    function cover(mount: HTMLElement) {
      canvas.width = mount.offsetWidth;
      canvas.height = mount.offsetHeight;
      mount.append(canvas);
    }
    cover(optics[index].mount);
    const step = (2 * Math.PI) / 10;
    const begin = performance.now();
    let changed = false,
      id: number;
    function change() {
      if (changed) return;
      changed = true;
      select(next);
      cover(optics[next].mount);
      frames[next].frame.querySelector(".caption")?.animate(
        [
          { opacity: 0.24, transform: "translateY(5px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 430, easing: "ease-out" },
      );
    }
    const tick = (now: number) => {
      const t = clamp((now - begin) / 600, 0, 1);
      if (t >= 0.415) change();
      if (t >= 1 || reduce.matches) {
        shutter?.();
        return;
      }
      const u = clamp(t < 0.415 ? 1 - t / 0.415 : (t - 0.445) / 0.555, 0, 1);
      const open = (1 - Math.cos(u * Math.PI)) * 0.5;
      const { width: W, height: H } = canvas;
      const radius = Math.hypot(W, H) * 0.52;
      const r = radius * open - 1,
        L = radius * 2;
      ctx.resetTransform();
      ctx.clearRect(0, 0, W, H);
      ctx.translate(W / 2, H / 2);
      ctx.rotate(open * 0.72);
      for (let k = 0; k < 10; k++) {
        ctx.rotate(step);
        ctx.beginPath();
        const edge = r * Math.tan(step / 2);
        ctx.moveTo(r, -edge);
        ctx.lineTo(r, edge);
        ctx.lineTo(
          L * Math.cos(step) - edge * Math.sin(step),
          L * Math.sin(step) - edge * Math.cos(step),
        );
        ctx.lineTo(L, -edge);
        ctx.closePath();
        const g = ctx.createLinearGradient(r, -edge, L * 0.8, r * 0.55);
        g.addColorStop(0, "#171e20");
        g.addColorStop(0.46, "#343f40");
        g.addColorStop(1, "#0b0e10");
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = "#596260";
        ctx.stroke();
      }
      id = requestAnimationFrame(tick);
    };
    shutter = () => {
      cancelAnimationFrame(id);
      change();
      canvas.remove();
      shutter = null;
    };
    id = requestAnimationFrame(tick);
  }
  document.querySelectorAll<HTMLButtonElement>(".step button").forEach(
    (button, i) =>
      (button.onclick = () => {
        shutter?.();
        show(index + (i ? 1 : -1));
      }),
  );
  stage.onkeydown = (e) => {
    if (!(e.target instanceof Element)) return;
    if (!strip || e.target === zoom || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    shutter?.();
    const was = strip.contains(e.target),
      full = e.target.matches("[data-open]");
    const n = (index + (e.key === "ArrowLeft" ? -1 : 1) + frames.length) % frames.length;
    const tool = e.target === toggle;
    select(n);
    if (tool) (settings.hidden ? thumbs[n] : toggle).focus({ preventScroll: true });
    if (was) thumbs[n].focus({ preventScroll: true });
    if (full) frames[n].frame.querySelector<HTMLButtonElement>("[data-open]")?.focus({ preventScroll: true });
  };
  select(0);
}
