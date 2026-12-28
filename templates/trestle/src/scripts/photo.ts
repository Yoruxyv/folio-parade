// A maker with one picture always keeps its original caption and pixels.
export function photography() {
  const photo = document.querySelector<HTMLImageElement>("figure img");
  const source = document.querySelector("figure source");
  const caption = document.querySelector("figcaption span");
  const warning = document.querySelector<HTMLElement>("figcaption strong");
  const inspect = document.querySelector<HTMLAnchorElement>(".inspect");
  if (!photo || !source || !caption || !inspect || !warning) return;
  const frame = photo.closest("figure");
  const closed = {
    fit: frame?.dataset.fit,
    file: photo.getAttribute("src"),
    small: source.getAttribute("srcset"),
    alt: photo.alt,
    caption: caption.textContent,
    notice: warning.textContent,
  };
  const expanded =
    document.querySelector<HTMLTemplateElement>("[data-expanded]")?.dataset;
  const viewer = document.querySelector("#inspection");
  if (
    viewer instanceof HTMLDialogElement &&
    typeof viewer.showModal === "function"
  ) {
    const view = viewer.querySelector(".viewport");
    const label = viewer.querySelector(".closer span");
    const zoom = viewer.querySelector("button.zoom");
    if (view && zoom && label) {
      const scale = (actual: boolean) => {
        zoom.setAttribute("aria-pressed", String(actual));
        view.classList.toggle("actual", actual);
        if (actual) {
          view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
          view.scrollTop = (view.scrollHeight - view.clientHeight) / 2;
          if (view instanceof HTMLElement) view.focus({ preventScroll: true });
        }
      };
      zoom.addEventListener("click", () =>
        scale(!view.classList.contains("actual")),
      );
      viewer.addEventListener("close", () => view.replaceChildren());
      inspect.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        const full = new Image();
        full.alt = photo.alt;
        full.src = inspect.href;
        view.replaceChildren(full);
        label.textContent = caption.textContent +
          (warning.hidden ? "" : " · " + warning.textContent);
        scale(false);
        viewer.showModal();
      });
    }
  }
  if (!expanded) return;
  // Views can share one original while using different metadata or mobile crops.
  let showingOpen = false;
  let request = 0;
  return (open: boolean) => {
    const ticket = ++request;
    const next = open ? expanded : closed;
    const { file, alt, caption: note } = next;
    if (!file || !alt || !note || open === showingOpen) return;
    const small = next.small || file;
    // Keep the previous picture and its honest caption while the new one loads.
    const pending = new Image();
    pending.onload = () => {
      if (ticket !== request) return;
      showingOpen = open;
      source.setAttribute("srcset", small);
      if (frame) frame.dataset.fit = next.fit || "contain";
      photo.src = file;
      photo.alt = alt;
      inspect.href = file;
      caption.textContent = note;
      warning.textContent = next.notice || "";
      warning.hidden = !next.notice;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        photo.animate?.([{ opacity: 0.82 }, { opacity: 1 }], {
          duration: 160,
          easing: "ease-out",
        });
      }
    };
    pending.src = matchMedia(source.getAttribute("media") || "all").matches
      ? small
      : file;
  };
}
