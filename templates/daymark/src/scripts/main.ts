export {};

document.querySelectorAll<HTMLAnchorElement>("[data-open]").forEach((trigger) => {
  const id = trigger.dataset.open;
  if (!id || typeof HTMLDialogElement === "undefined") return;
  const panel = document.getElementById(id);
  if (!(panel instanceof HTMLDialogElement) || typeof panel.showModal !== "function") return;
  // The title links to the case until Quick view can take over its hit area.
  trigger.closest(".open")?.querySelector(".case-label a")?.removeAttribute("href");
  trigger.hidden = false;
  trigger.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof panel.showModal !== "function") return;
    event.preventDefault();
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

const selectors = document.querySelectorAll<HTMLAnchorElement>("[data-select]");
const studies = document.querySelectorAll<HTMLElement>(".stage article");
selectors.forEach((button, index) => {
  if (!studies[index]) return;
  const select = () => {
    selectors.forEach((entry, i) => entry.setAttribute("aria-current", String(i === index)));
    studies.forEach((study, i) => (study.hidden = i !== index));
  };
  if (history.state?.daymarkCase === button.pathname) select();
  button.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select();
    // Restore the desk on Back without adding a history entry for each selection.
    try {
      history.replaceState({ ...history.state, daymarkCase: button.pathname }, "");
    } catch {
      // A restricted embed can still switch projects.
    }
    if (innerWidth <= 820) {
      const heading = studies[index];
      if (heading.getBoundingClientRect().top > innerHeight * 0.62)
        heading.scrollIntoView({ block: "start" });
    }
  });
});

// Use a separate pose per piece of evidence. All case text also lives on
// the permanent page. A rapid choice starts from the current CSS pose.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
studies.forEach((study, i) => {
  const field = study.querySelector<HTMLElement>(".vision");
  const controls = field?.querySelector<HTMLElement>(".sequence");
  if (!field || !controls) return;
  const memo = [...field.querySelectorAll<HTMLElement>(".memo")];
  const options = [...controls.querySelectorAll("button")];
  const image = field.querySelector<HTMLImageElement>("img.cover");
  if (image) {
    const frame = () =>
      image.classList.add(image.naturalHeight > image.naturalWidth * 1.24 ? "portrait" : "wide");
    if (image.complete) frame();
    else image.addEventListener("load", frame, { once: true });
  }
  function focusMemo() {
    for (const el of memo) {
      const para = el.querySelector("p");
      if (!para) continue;
      para.tabIndex = !el.inert && para.scrollHeight > para.clientHeight + 1 ? 0 : -1;
    }
  }
  new ResizeObserver(focusMemo).observe(field);
  field.classList.toggle("printed", !!field.querySelector(".local"));
  const choose = (n: number) => {
    study.dataset.page = String(n);
    options.forEach((b, k) => b.setAttribute("aria-pressed", String(k === n)));
    memo.forEach((el, k) => {
      el.setAttribute("aria-hidden", String(k + 1 !== n));
      el.inert = k + 1 !== n;
    });
    focusMemo();
  };
  options.forEach((button, n) => {
    button.onclick = () => {
      if (Number(study.dataset.page) !== n) choose(n);
    };
    button.onkeydown = (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next = options[(n + (e.key === "ArrowRight" ? 1 : -1) + options.length) % options.length];
      next.focus();
      next.click();
    };
  });
  controls.hidden = options.length < 2;
  choose(0);
  selectors[i]?.addEventListener("click", () => {
    if (calm.matches) return;
    const objects = study.querySelector(".objects");
    if (!objects) return;
    objects.getAnimations().forEach((a) => a.cancel());
    objects.animate(
      [
        { transform: "translateY(4%) rotateZ(4deg)", opacity: 0.6 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 460, easing: "cubic-bezier(.18,.7,.23,1)" },
    );
  });
});
