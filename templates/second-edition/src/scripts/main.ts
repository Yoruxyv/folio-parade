export {};

document.querySelectorAll<HTMLAnchorElement>("[data-open]").forEach((trigger) => {
  const id = trigger.dataset.open;
  if (!id || typeof HTMLDialogElement === "undefined") return;
  const panel = document.getElementById(id);
  trigger.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(panel instanceof HTMLDialogElement) || typeof panel.showModal !== "function") return;
    event.preventDefault();
    panel.showModal();
    panel.scrollTop = 0;
    unfold(trigger, panel);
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

// Scope the reading preference to this tab and portfolio, including permanent pages.
const tools = [...document.querySelectorAll<HTMLButtonElement>(".size")];
const key = "edition-size:" + location.pathname.split("/essays/")[0].replace(/\/$/, "");
let large = false;
function applySize(next: boolean) {
  large = next;
  for (const button of tools) {
    button.closest("dialog,.reader")?.querySelector("article")?.classList.toggle("large", large);
    button.setAttribute("aria-pressed", String(large));
    button.textContent = large ? "Standard text" : "Larger text";
  }
}
function restoreSize() {
  try {
    applySize(sessionStorage.getItem(key) === "large");
  } catch {
    applySize(large);
  }
}
restoreSize();
window.addEventListener("pageshow", restoreSize);
for (const button of tools) {
  button.onclick = () => {
    applySize(!large);
    try {
      sessionStorage.setItem(key, large ? "large" : "standard");
    } catch {
      /* May be a local file. */
    }
  };
  button.hidden = false;
}
document.querySelectorAll("dialog").forEach((reader) => {
  const bar = reader.querySelector<HTMLElement>(".progress");
  const article = reader.querySelector("article");
  if (!bar || !article) return;
  const progress = () => {
    const available = reader.scrollHeight - reader.clientHeight;
    bar.hidden = available <= 1;
    bar.style.transform = "scaleX(" + (available > 0 ? reader.scrollTop / available : 1) + ")";
  };
  reader.addEventListener("scroll", progress);
  new ResizeObserver(progress).observe(article);
});

// Align the opening reader to the actual cover bounds, including a scrolled row.
function unfold(trigger: HTMLAnchorElement, panel: HTMLDialogElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const jacket = trigger.querySelector(".jacket");
  if (!jacket) {
    panel.animate(
      [
        { opacity: 0.15, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 285, easing: "ease-out" },
    );
    return;
  }
  const from = jacket.getBoundingClientRect(),
    to = panel.getBoundingClientRect();
  const sleeve = document.createElement("div");
  sleeve.className = "cover-motion";
  sleeve.setAttribute("aria-hidden", "true");
  sleeve.append(jacket.cloneNode(true));
  panel.append(sleeve);
  const zoom = panel.animate(
    [
      {
        transform:
          "translate(" +
          (from.x - to.x + (from.width - to.width) / 2) +
          "px," +
          (from.y - to.y + (from.height - to.height) / 2) +
          "px) scale(" +
          from.width / to.width +
          "," +
          from.height / to.height +
          ")",
      },
      { transform: "none" },
    ],
    { duration: 655, easing: "cubic-bezier(.17,.76,.21,1)" },
  );
  sleeve.style.transformOrigin = "left center";
  const open = sleeve.animate(
    [
      { transform: "none" },
      { transform: "rotateY(-72deg)", offset: 0.76 },
      { transform: "rotateY(-94deg)" },
    ],
    { duration: 710, delay: 96, easing: "cubic-bezier(.55,0,.2,1)", fill: "both" },
  );
  function clear() {
    sleeve.remove();
    zoom.cancel();
    open.cancel();
    panel.removeEventListener("close", clear);
  }
  open.onfinish = clear;
  panel.addEventListener("close", clear, { once: true });
}
