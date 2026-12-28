import { arrange } from "./arrange";

function mount() {
  const get = (id: string) => document.getElementById(id);
  const field = get("word"),
    stage = get("proofs"),
    measure = get("measure"),
    reset = get("reset"),
    main = document.querySelector("main");
  const edit = document.querySelector<HTMLElement>(".edit");
  if (
    !(field instanceof HTMLInputElement) ||
    !stage ||
    !measure ||
    !main ||
    !reset ||
    !edit
  )
    return;
  const weight = document.querySelector<HTMLInputElement>("#weight");
  const labels = Array.from(
    document.querySelectorAll<HTMLElement>("[data-proof]"),
  );
  const ctxs = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-choice]"),
  );
  const home = field.defaultValue;
  // Only a deliberate, same-tab family change carries a trial. Never save
  // keystrokes, put the word in a link or transfer a face's opening sample.
  const key = "counterform:trial";
  let edited = false;
  try {
    const trial = sessionStorage.getItem(key);
    if (trial) {
      sessionStorage.removeItem(key);
      const { path, word } = JSON.parse(trial);
      if (path === location.pathname && typeof word === "string" && word.trim()) {
        field.value = word;
        edited = true;
      }
    }
  } catch {
    // Storage may be blocked. The family pages remain independent.
  }
  for (const link of document.querySelectorAll<HTMLAnchorElement>(".picker a")) {
    link.addEventListener("click", (event) => {
      if (!edited || !field.value.trim() || event.defaultPrevented ||
          event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({ path: link.pathname, word: field.value }));
      } catch {
        // Keep the native link working if storage is unavailable.
      }
    });
  }
  // Measure the actual font, including fallback runs. One read suffices for every application.
  function fit() {
    if (!measure || !stage) return;
    const width = measure.getBoundingClientRect().width;
    const ideal = Math.min(57, 9500 / Math.max(1, width));
    stage.style.setProperty("--fit", ideal + "cqi");
    stage.classList.toggle("long", ideal < 7);
  }
  let pending = 0;
  function draw() {
    const value =
      field instanceof HTMLInputElement && field.value.trim()
        ? field.value
        : home;
    for (const el of labels) el.textContent = value;
    if (measure) measure.textContent = value;
    if (weight && main) {
      const v = Math.min(
        Number(weight.max),
        Math.max(Number(weight.min), weight.valueAsNumber),
      );
      main.style.setProperty("--weight", String(v));
      const output = document.querySelector("output");
      if (output) output.value = String(v);
    }
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(fit);
  }
  let composing = false;
  field.addEventListener("compositionstart", () => (composing = true));
  field.addEventListener("compositionend", () => {
    composing = false;
    edited = true;
    draw();
  });
  field.addEventListener("input", (e) => {
    if (composing || (e instanceof InputEvent && e.isComposing)) return;
    edited = true;
    draw();
  });
  weight?.addEventListener("input", draw);
  function show(mode: string, animate = true) {
    if (stage) arrange(stage, mode, animate);
    for (const button of ctxs)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.choice === mode),
      );
  }
  for (const button of ctxs) {
    // Pointer selection of a view must not dismiss the edit keyboard or the caret.
    button.addEventListener("pointerdown", (e) => {
      if (document.activeElement === field) e.preventDefault();
    });
    button.addEventListener("click", () =>
      show(button.dataset.choice ?? "far"),
    );
  }
  function restore() {
    edited = false;
    if (field instanceof HTMLInputElement) field.value = home;
    if (weight) weight.value = weight.defaultValue;
    composing = false;
    show("far", false);
    draw();
  }
  reset.addEventListener("click", () => {
    restore();
    field.focus();
    field.select();
  });
  window.addEventListener("pagehide", restore);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) restore();
  });
  const menu = document.querySelector("details");
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu && e.target instanceof Element && !menu.contains(e.target))
      menu.open = false;
  });
  edit.hidden = false;
  draw();
  function missing() {
    const message = get("fallback");
    if (message) message.hidden = false;
    fit();
  }
  if ("fonts" in document)
    document.fonts
      .load("100px Specimen", "Aa")
      .then((faces) => (faces.length ? fit() : missing()))
      .catch(missing);
  window.addEventListener("resize", fit, { passive: true });
}
mount();
