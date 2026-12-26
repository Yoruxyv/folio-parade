document.querySelectorAll(".copy").forEach(
  (button) =>
    (button.onclick = async () => {
      const citation = button.previousElementSibling;
      const status = button.nextElementSibling;
      try {
        await navigator.clipboard.writeText(citation.textContent.trim());
        status.textContent = "Reference copied.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Selected. Use your device’s Copy command.";
      }
    }),
);

for (const button of document.querySelectorAll(".copy")) button.hidden = false;
const intro = document.querySelector(".intro");
if (window.ResizeObserver)
  new ResizeObserver(() => intro.style.setProperty("--sheet", intro.offsetHeight + "px")).observe(intro);
import { illustrate } from "./tide.js";
const drawing = document.querySelector(".lagoon");
if (drawing) illustrate(drawing);
