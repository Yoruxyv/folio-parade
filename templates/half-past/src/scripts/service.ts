import { shift, sourceOf } from "./motion";
const root = document.querySelector<HTMLElement>("#window");
const first = root?.querySelector<HTMLElement>("main");
const notice = document.querySelector<HTMLElement>("[role=status]");
function connect(host: HTMLElement, initial: HTMLElement) {
  const start = initial.dataset.scene;
  if (!start) return;
  const pages = new Map<string, HTMLElement>([[start, initial]]);
  for (const source of document.querySelectorAll<HTMLTemplateElement>(
    "template[data-key]",
  )) {
    const other = source.content.querySelector<HTMLElement>("main");
    if (source.dataset.key && other) pages.set(source.dataset.key, other);
  }
  const web = /^https?:$/.test(location.protocol);
  const base = host.dataset.root ?? "/";
  let shown = initial;
  function enhance(el: HTMLElement) {
    const control = el.querySelector<HTMLButtonElement>("[data-print]");
    if (control) control.hidden = false;
    const photo = el.querySelector<HTMLImageElement>(".pastry picture img");
    if (photo) {
      const showSign = () => {
        photo.closest("figure")?.classList.toggle("plain", !photo.naturalWidth);
      };
      photo.onload = photo.onerror = showSign;
      if (photo.complete && photo.currentSrc) showSign();
    }
  }
  enhance(shown);
  // Start just the requested local photo on intent. Never warm every branch.
  let warm: HTMLImageElement | undefined;
  function prepare(e: Event) {
    if (!(e.target instanceof Element)) return;
    const key =
      e.target.closest<HTMLAnchorElement>("a[data-switch]")?.dataset.switch;
    const img = key ? pages.get(key)?.querySelector("picture img") : null;
    if (!(img instanceof HTMLImageElement)) return;
    const src = sourceOf(img),
      current = shown.querySelector<HTMLImageElement>("picture img");
    if (
      !src ||
      src === warm?.getAttribute("src") ||
      (current && src === sourceOf(current))
    )
      return;
    warm = new Image();
    warm.decoding = "async";
    warm.src = src;
    warm.decode?.().catch(() => {
      warm = undefined;
    });
  }
  host.addEventListener("pointerover", prepare, { passive: true });
  host.addEventListener("focusin", prepare);
  host.addEventListener("pointerdown", prepare, { passive: true });
  function change(key: string, focus: "service" | "branch" | null) {
    const next = pages.get(key);
    if (!next) return;
    const previous = shown;
    previous.querySelector("details")?.removeAttribute("open");
    if (previous !== next) {
      const old = previous.querySelector<HTMLImageElement>("picture img");
      const outgoing =
        old?.complete && old.naturalWidth
          ? (sourceOf(old) ?? undefined)
          : undefined;
      previous.querySelector(".leaving")?.remove();
      const caption = previous.querySelector("figcaption");
      if (caption) caption.hidden = false;
      // Replace copy, hours and prices atomically. No animation owns application state.
      enhance(next);
      shown = next;
      host.replaceChildren(next);
      document.title = next.dataset.name ?? document.title;
      if (notice) notice.textContent = document.title;
      shift(previous, next, outgoing);
    }
    if (focus)
      next
        .querySelector<HTMLElement>(
          focus === "branch"
            ? ".place summary"
            : ".service [aria-current],.service.solo",
        )
        ?.focus({ preventScroll: true });
  }
  host.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("[data-print]")) return window.print();
    const a = event.target.closest<HTMLAnchorElement>("a[data-switch]");
    if (
      !a ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      !a.dataset.switch ||
      !pages.has(a.dataset.switch)
    )
      return;
    if (web && a.pathname !== location.pathname)
      history.pushState(null, "", a.href);
    event.preventDefault();
    change(a.dataset.switch, a.closest(".place") ? "branch" : "service");
  });
  addEventListener("popstate", () =>
    change(
      location.pathname.slice(base.length).replace(/\/$/, "") || start,
      null,
    ),
  );
  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && !e.target.closest("details"))
      shown.querySelector("details")?.removeAttribute("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && shown.querySelector("details[open]")) {
      shown.querySelector("details")?.removeAttribute("open");
      shown.querySelector("summary")?.focus();
    }
  });
}
if (root && first) connect(root, first);
