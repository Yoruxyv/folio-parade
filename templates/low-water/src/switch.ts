// Both pages remain ordinary links. Only the optional comparison changes in place.
const toggle = document.querySelector<HTMLButtonElement>("[data-toggle]");
const previous = document.querySelector<HTMLElement>("[data-previous]");
const current = document.querySelector<HTMLElement>("[data-current]");
const record = document.getElementById("record");

if (toggle && previous && current && record) {
  const [open, close] = toggle.querySelectorAll("span");
  const canLink = location.protocol === "https:" || location.protocol === "http:";
  const update = (low: boolean) => {
    document.body.dataset.archive = String(low);
    current.hidden = open.hidden = low;
    previous.hidden = close.hidden = record.hidden = !low;
    toggle.setAttribute("aria-expanded", String(low));
  };
  const restore = () => {
    if (location.hash && location.hash !== "#earlier" && !toggle.hidden) return;
    document.body.classList.remove("animate");
    update(location.hash === "#earlier");
  };
  restore();
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const low = !current.hidden;
    document.body.classList.add("animate");
    update(low);
    if (canLink) {
      const url = new URL(location.href);
      url.hash = low ? "earlier" : "";
      history.pushState(null, "", url);
    }
  });
  window.addEventListener("popstate", restore);
}
