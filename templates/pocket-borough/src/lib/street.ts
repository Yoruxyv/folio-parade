export function openStreet() {
  const root = document.querySelector<HTMLElement>(".landing")!;
  const street = root.querySelector<HTMLElement>(".district")!;
  const shops = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-shop]"));
  const previews = Array.from(root.querySelectorAll<HTMLElement>("[data-current]"));
  const prev = root.querySelector<HTMLButtonElement>("[data-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-next]");
  const motion = root.querySelector<HTMLButtonElement>("[data-pause]")!;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let selected = 0;
  const cases = shops.map(shop => shop.getAttribute("href")!);
  const hash = (index: number) => "#shop-" + shops[index].dataset.shop;

  // Without script, each storefront opens a permanent page and the named
  // anchors point to the text records. With script, a hash lights an address.
  shops.forEach((shop, index) => {
    shop.href = hash(index);
    document.getElementById(hash(index).slice(1))?.removeAttribute("id");
  });
  const visits = document.querySelectorAll<HTMLAnchorElement>("[data-visit]");
  visits.forEach(link => {
    link.addEventListener("click", () => {
      root.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  });
  root.dataset.enhanced = "";

  function position() {
    const lot = shops[0].getBoundingClientRect().width;
    const width = root.clientWidth;
    const margin = next ? next.offsetWidth + .055 * width : 0;
    const free = Math.max(lot, width - 2 * margin);
    const capacity = Math.max(1, Math.floor(free / lot));
    const shown = Math.min(shops.length, capacity);
    const start = Math.min(shops.length - shown, Math.max(0, selected - Math.floor((shown - 1) / 2)));
    const pan = Math.round(lot * ((shops.length - shown) / 2 - start));
    street.style.setProperty("--pan", pan + "px");
    shops.forEach((shop, index) => {
      const visible = index >= start && index < start + shown;
      shop.toggleAttribute("data-cropped", !visible);
      shop.tabIndex = visible ? 0 : -1;
    });
  }

  function update() {
    const match = shops.findIndex((_, index) => hash(index) === location.hash);
    if (match < 0 && location.hash) return;
    selected = Math.max(0, match);
    shops.forEach((shop, index) => {
      if (index === selected) shop.setAttribute("aria-current", "true");
      else shop.removeAttribute("aria-current");
      // A second visit opens the case. Preserve the native link for
      // keyboard activation, new tabs and installations at a subpath.
      shop.setAttribute("href", index === selected ? cases[index] : hash(index));
      shop.setAttribute("aria-label", (index === selected ? "Read notes on " : "Select ") + shop.title);
      previews[index].hidden = index !== selected;
    });
    visits.forEach(link => { link.hidden = link.dataset.visit === shops[selected].dataset.shop; });
    position();
  }
  function step(direction: number) {
    location.hash = hash((selected + direction + shops.length) % shops.length);
    update();
  }

  function setMotion(enabled: boolean) {
    root.toggleAttribute("data-moving", enabled);
    root.toggleAttribute("data-still", !enabled);
    motion.title = enabled ? "Pause motion" : "Play motion";
    motion.setAttribute("aria-label", motion.title);
  }
  motion.hidden = false;
  motion.addEventListener("click", () => setMotion(!root.hasAttribute("data-moving")));
  preference.addEventListener("change", () => setMotion(!preference.matches));

  prev?.addEventListener("click", () => step(-1));
  next?.addEventListener("click", () => step(1));
  window.addEventListener("hashchange", update);
  root.addEventListener("keydown", event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (!next || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    const focus = document.activeElement;
    if (!street.contains(focus) && focus !== next && focus !== prev) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const index = (selected + direction + shops.length) % shops.length;
    if (street.contains(focus)) shops[index].focus({ preventScroll: true });
    step(direction);
  });
  update();
  position();
  new ResizeObserver(position).observe(street);
  window.addEventListener("resize", position);
  requestAnimationFrame(() => setMotion(!preference.matches));
}
