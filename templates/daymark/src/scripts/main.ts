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
  const facts = study.querySelector<HTMLElement>(".facts");
  if (!field || !controls || !facts) return;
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
  // Keep Tab order identical to the visual order at both breakpoints.
  const compact = matchMedia("(max-width:820px)");
  const place = () => {
    const focused = field.contains(document.activeElement) && document.activeElement;
    if (compact.matches) study.append(field);
    else study.prepend(field);
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  };
  if (compact.matches) place();
  compact.addEventListener("change", place);
  field.classList.toggle("printed", !!field.querySelector(".local"));
  const choose = (n: number) => {
    study.dataset.page = String(n);
    options.forEach((b, k) => b.setAttribute("aria-pressed", String(k === n)));
    memo.forEach((el, k) => {
      el.setAttribute("aria-hidden", String(k + 1 !== n));
      el.inert = k + 1 !== n;
    });
    facts.hidden = true;
    focusMemo();
    if (!calm.matches) {
      const sun = field.querySelector(".sun");
      if (!sun) return;
      sun.getAnimations().forEach((a) => a.cancel());
      sun.animate(
        [
          { rotate: "-12deg", scale: ".96" },
          { rotate: "0deg", scale: "1" },
        ],
        { duration: 950, easing: "cubic-bezier(.19,.7,.21,1)" },
      );
    }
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
        { transform: "translateY(6%) rotateY(28deg) rotateZ(5deg) scale(.84)", opacity: 0 },
        { transform: "rotateY(-4deg) scale(1.03)", offset: 0.76 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 800, easing: "cubic-bezier(.18,.7,.23,1)" },
    );
  });
  field.onpointermove = (e) => {
    if (calm.matches || e.pointerType === "touch") return;
    const b = field.getBoundingClientRect();
    field.style.setProperty("--dy", 4 - (8 * (e.clientY - b.top)) / b.height + "deg");
    field.style.setProperty("--dx", (12 * (e.clientX - b.left)) / b.width - 6 + "deg");
  };
  field.onpointerleave = () => {
    field.style.removeProperty("--dx");
    field.style.removeProperty("--dy");
  };
});
