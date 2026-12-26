import { illustrate } from "./tide";

for (const button of document.querySelectorAll<HTMLButtonElement>(".copy")) {
  const citation = button.previousElementSibling;
  const status = button.nextElementSibling;
  if (!citation || !status) continue;
  button.hidden = false;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      status.textContent = "Reference copied.";
    } catch {
      const selection = getSelection();
      if (!selection) {
        status.textContent = "Select the reference and use your device’s Copy command.";
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Selected. Use your device’s Copy command.";
    }
  };
}

const intro = document.querySelector<HTMLElement>(".intro");
if (intro && typeof ResizeObserver !== "undefined")
  new ResizeObserver(() => intro.style.setProperty("--sheet", intro.offsetHeight + "px")).observe(intro);

const drawing = document.querySelector<HTMLElement>(".lagoon");
if (drawing) illustrate(drawing);
