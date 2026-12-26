// Use the real path and pencil dimensions. Only the travelling copy is fixed
// to the viewport. Cancelling a flight always leaves the HTML state intact.
export function pencil(main: HTMLElement, reduce: MediaQueryList) {
  const source = main.querySelector<HTMLElement>(".pencil");
  let stop = () => {};
  function underline() {
    stop();
    if (reduce.matches || !main.classList.contains("book")) return;
    const path = main.querySelector<SVGPathElement>("#projects .ink path");
    if (!source || !path) return;
    const matrix = path.getScreenCTM(),
      length = path.getTotalLength();
    const rect = source.getBoundingClientRect();
    if (!matrix || !rect.width) return;
    const holder = document.createElement("div"),
      pen = source.cloneNode(true);
    if (!(pen instanceof HTMLElement)) return;
    holder.className = "book traveller";
    holder.setAttribute("aria-hidden", "true");
    holder.inert = true;
    const width = source.offsetWidth,
      h = source.offsetHeight;
    pen.style.width = width + "px";
    pen.style.height = h + "px";
    holder.append(pen);
    document.body.append(holder);
    const rotation = new DOMMatrix(getComputedStyle(source).transform);
    const angle = Math.atan2(rotation.b, rotation.a);
    const distance = width / 2 + 36;
    const x = rect.left + rect.width / 2 - distance * Math.cos(angle),
      y = rect.top + rect.height / 2 - distance * Math.sin(angle);
    const pose = (x: number, y: number, angle: number, scale = 1) =>
      "translate(" +
      x +
      "px," +
      (y - h / 2) +
      "px) rotate(" +
      angle +
      "rad) scale(" +
      scale +
      ") translateX(36px)";
    const rest = { transform: pose(x, y, angle) };
    const frames: Keyframe[] = [{ ...rest, easing: "cubic-bezier(.35,0,.75,.52)" }];
    const point = (t: number) => path.getPointAtLength(t * length).matrixTransform(matrix);
    const a = point(0),
      pitch = innerWidth < 761 ? -2.17 : -1.07;
    const air = {
      transform: pose(x * 0.46 + a.x * 0.54, Math.min(y, a.y) - 64, (angle + pitch) * 0.54, 1.08),
      easing: "ease-out",
    };
    frames.push({ ...air, offset: 0.18 });
    for (let i = 0; i <= 76; i++) {
      const t = i / 76,
        pt = point(t);
      frames.push({
        offset: 0.325 + 0.382 * t,
        transform: pose(pt.x, pt.y, pitch + 0.044 * Math.sin(t * 14), 0.94),
      });
    }
    // Let the weight of the pencil settle at each end of the trip.
    frames.push(
      { ...air, offset: 0.84, easing: "cubic-bezier(.2,.58,.25,1)" },
      { ...rest, offset: 0.964 },
      { ...rest },
    );
    source.style.visibility = "hidden";
    const flight = pen.animate(frames, { duration: 1360, fill: "both" });
    const ink = path.animate(
      [
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDasharray: 1, strokeDashoffset: 0 },
      ],
      { duration: 1360 * 0.382, delay: 1360 * 0.325, fill: "both" },
    );
    const clean = () => {
      flight.onfinish = null;
      flight.cancel();
      ink.cancel();
      holder.remove();
      source.style.removeProperty("visibility");
      stop = () => {};
    };
    stop = clean;
    flight.onfinish = clean;
  }
  window.addEventListener("scroll", () => stop(), { passive: true });
  return { underline, stop: () => stop() };
}
