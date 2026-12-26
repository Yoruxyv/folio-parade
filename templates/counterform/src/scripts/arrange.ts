// Read the old and new layout once. Only the two solid colour fields stretch.
// The type and paper move at a uniform scale, including during an interruption.
export function arrange(stage: HTMLElement, mode: string, animate = true) {
  if (stage.dataset.mode === mode) return;
  const move =
    animate &&
    typeof stage.animate === "function" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = Array.from(
    stage.querySelectorAll<HTMLElement>(".tint, .plate, .bill, .paper"),
  );
  const before = items.map((el) => el.getBoundingClientRect());
  for (const el of items) el.getAnimations?.().forEach((a) => a.cancel());
  stage.dataset.mode = mode;
  if (!move) return;
  const after = items.map((el) => el.getBoundingClientRect());
  const timing = { duration: 470, easing: "cubic-bezier(.22,.74,.17,1)" };
  items.forEach((el, i) => {
    const a = before[i],
      b = after[i];
    if (!b.width || !a.width) return;
    if (el.classList.contains("tint")) {
      el.animate(
        [
          { transform: "scaleX(" + a.width / b.width + ")" },
          { transform: "scaleX(1)" },
        ],
        timing,
      );
      return;
    }
    const dx = a.left - b.left + (a.width - b.width) / 2;
    const dy = a.top - b.top + (a.height - b.height) / 2;
    const scale = Math.min(a.width / b.width, a.height / b.height);
    el.animate(
      [
        { translate: dx + "px " + dy + "px", scale: String(scale) },
        { translate: "0px 0px", scale: "1" },
      ],
      timing,
    );
  });
}
