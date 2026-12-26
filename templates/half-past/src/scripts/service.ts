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
  }
  enhance(shown);
  function change(key: string, focus: boolean) {
    const next = pages.get(key);
    if (!next) return;
    const previous = shown;
    previous.querySelector("details")?.removeAttribute("open");
    if (previous !== next) {
      for (const animation of previous.getAnimations?.({ subtree: true }) ?? [])
        animation.cancel();
      previous.querySelectorAll(".leaving").forEach((el) => el.remove());
      const target = next.querySelector<HTMLImageElement>("img");
      const old = previous.querySelector<HTMLImageElement>("img");
      // Switch copy and price in one DOM operation. Only the non-informational light and framing animate.
      enhance(next);
      shown = next;
      host.replaceChildren(next);
      document.title = next.dataset.name ?? document.title;
      if (notice) notice.textContent = document.title;
      if (
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        typeof next.animate === "function"
      ) {
        const ease = "cubic-bezier(.19,.81,.19,1)";
        next
          .querySelector(".awning")
          ?.animate(
            [
              { transform: "translateY(-54%)" },
              { transform: "translateY(5%)", offset: 0.72 },
              { transform: "translateY(0)" },
            ],
            { duration: 430, easing: ease },
          );
        next
          .querySelector(".seal")
          ?.animate(
            [
              { transform: "rotate(-36deg)" },
              { transform: "rotate(14deg)", offset: 0.72 },
              { transform: "rotate(9deg)" },
            ],
            { duration: 560, easing: "ease-out" },
          );
        next
          .querySelector(".brand")
          ?.animate(
            [
              { transform: "translateY(-9px) rotate(-1.5deg)" },
              { transform: "none" },
            ],
            { duration: 360, easing: ease },
          );
        if (
          old?.complete &&
          old.naturalWidth &&
          target &&
          target.getAttribute("src") !== old.getAttribute("src")
        ) {
          const backdrop = old.cloneNode();
          if (backdrop instanceof HTMLImageElement) {
            backdrop.src = old.currentSrc || old.src;
            backdrop.alt = "";
            backdrop.className = "leaving";
            target.closest("picture")?.after(backdrop);
            const wipe = backdrop.animate(
              [
                { transform: "translateY(0)" },
                { transform: "translateY(-101%)" },
              ],
              { duration: 440, easing: ease },
            );
            wipe.onfinish = wipe.oncancel = () => backdrop.remove();
            // The visible photo may still be decoding on a cold load.
            if (!target.complete && typeof target.decode === "function") {
              wipe.pause();
              const resume = () => {
                if (wipe.playState === "paused") wipe.play();
              };
              target.decode().then(resume, resume);
              window.setTimeout(resume, 500);
            }
          }
        }
      }
    }
    if (focus)
      next
        .querySelector<HTMLElement>(".service [aria-current],.service.solo")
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
    change(a.dataset.switch, true);
  });
  addEventListener("popstate", () =>
    change(
      location.pathname.slice(base.length).replace(/\/$/, "") || start,
      false,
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
