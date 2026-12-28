export {};

const main = document.querySelector("main")!;
const frames = [...main.querySelectorAll<HTMLElement>("[data-frame]")];
const articles = [...main.querySelectorAll<HTMLElement>("[data-feature]")];
const status = document.querySelector<HTMLElement>("#announce")!;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const viewer = document.querySelector<HTMLDialogElement>("#viewer");
const preview = viewer?.querySelector("img");
let active: HTMLElement | undefined;
let cleanup: number | undefined;
let outgoing: HTMLElement | undefined;
let lastStep = -Infinity;

// Keep a legible case study even if an asset vanishes after deployment.
for (const image of main.querySelectorAll<HTMLImageElement>("img")) {
  const failed = () => {
    const frame = image.closest<HTMLElement>("[data-zoom]");
    if (frame) {
      frame.hidden = true;
      frame.parentElement!.querySelector<HTMLElement>(".unavailable")!.hidden = false;
    }
    image.closest(".atmosphere")?.classList.remove("illustrated");
    if (frame) frame.closest(".stage")?.classList.add("missing");
    image.hidden = true;
  };
  image.addEventListener("error", failed, { once: true });
  if (image.complete && !image.naturalWidth) failed();
}

function clearMotion() {
  window.clearTimeout(cleanup);
  outgoing?.classList.remove("leaving", "reverse");
  active?.classList.remove("enter", "reverse");
  outgoing = undefined;
}

function show(hash: string) {
  const target = frames.find((frame) => "#" + frame.id === hash) ?? frames[0];
  if (target === active) return;
  clearMotion();
  const feature = target.closest<HTMLElement>("[data-feature]")!;
  const sequence = [...feature.querySelectorAll<HTMLElement>("[data-frame]")];
  const i = sequence.indexOf(target);
  const changeProject = !active || !feature.contains(active);
  const now = performance.now();
  // Rapid key repeats still select every step. Don't restart a full 3D turn on each repeat.
  const animate = !changeProject && !reduced.matches && now - lastStep > 180 &&
    [...target.querySelectorAll("img")].every((img) => img.complete);
  lastStep = changeProject ? -Infinity : now;

  if (changeProject) {
    for (const article of articles) article.hidden = article !== feature;
    for (const link of document.querySelectorAll<HTMLAnchorElement>("#work [data-project]")) {
      if (link.hash === "#" + sequence[0].id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    for (const img of feature.querySelectorAll("img")) img.loading = "eager";
  }

  if (active) {
    active.classList.remove("active");
    active.inert = true;
  } else {
    for (const frame of frames) frame.inert = frame !== target;
  }
  target.classList.add("active");
  target.inert = false;
  const steps = feature.querySelectorAll<HTMLAnchorElement>("[data-step]");
  feature.querySelector("[data-step][aria-current]")?.removeAttribute("aria-current");
  steps[i]?.setAttribute("aria-current", "step");
  if (sequence.length > 1) {
    const prev = feature.querySelector<HTMLAnchorElement>("[data-prev]")!;
    const next = feature.querySelector<HTMLAnchorElement>("[data-next]")!;
    const last = i === sequence.length - 1;
    prev.href = "#" + sequence[(i + sequence.length - 1) % sequence.length].id;
    next.href = "#" + sequence[(i + 1) % sequence.length].id;
    next.querySelector("span")!.textContent = last ? "Restart" : "Next step";
    next.classList.toggle("restart", last);
  }
  if (animate && active) {
    outgoing = active;
    const reverse = i < sequence.indexOf(active);
    target.classList.toggle("reverse", reverse);
    active.classList.toggle("reverse", reverse);
    active.classList.add("leaving");
    target.classList.add("enter");
    cleanup = window.setTimeout(clearMotion, 660);
  }
  if (active) {
    const lines = [...target.querySelectorAll("figcaption > *")].map(el => el.textContent);
    status.textContent = [feature.getAttribute("aria-label"), ...lines].join(". ");
    if (changeProject) window.scrollTo(0, 0);
  }
  active = target;
}

function navigate(hash: string) {
  if (location.hash !== hash) {
    try { history.pushState(null, "", hash); }
    catch { location.hash = hash; }
  }
  show(hash);
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.button) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a");
  if (!link) return;
  if (link.hasAttribute("data-zoom") && preview && viewer?.showModal) {
    event.preventDefault();
    preview.src = link.href;
    preview.alt = link.querySelector("img")!.alt;
    viewer.showModal();
    viewer.scrollTo(0, 0);
  } else if (link.matches("[data-project], [data-step], [data-next], [data-prev]")) {
    event.preventDefault();
    link.closest<HTMLElement>("[popover]")?.hidePopover?.();
    navigate(link.hash);
  }
});

main.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const source = event.target as Element;
  if (!source.closest(".chapters, .paging, [data-zoom]")) return;
  const feature = active!.closest("article")!;
  const link = feature.querySelector<HTMLAnchorElement>(event.key === "ArrowRight" ? "[data-next]" : "[data-prev]");
  if (!link) return;
  event.preventDefault();
  navigate(link.hash);
  if (!source.closest(".paging")) feature.querySelector<HTMLElement>("[aria-current=step]")?.focus({ preventScroll: true });
});

if (viewer && preview) {
  const sizeButton = viewer.querySelector<HTMLButtonElement>(".magnify")!;
  viewer.addEventListener("click", (event) => {
    if (event.target === preview || event.target === sizeButton) {
      const native = preview.classList.toggle("native");
      sizeButton.textContent = native ? "Fit image" : "Actual size";
      viewer.scrollTo(0, 0);
    } else viewer.close();
  });
  viewer.addEventListener("close", () => {
    preview.classList.remove("native");
    sizeButton.textContent = "Actual size";
    preview.removeAttribute("src");
  });
}

function restore() {
  if (viewer?.open) viewer.close();
  show(location.hash);
}
window.addEventListener("hashchange", restore);
window.addEventListener("popstate", restore);
show(location.hash);
document.documentElement.classList.add("ready");
