const runs = [...document.querySelectorAll<HTMLElement>("[data-run]")];
const marker = document.querySelector<HTMLElement>(".rule i");
function readRun() {
  const chosen =
    runs.find((row) => row.dataset.run === location.hash.slice(1)) ?? runs[0]!;
  const id = chosen.dataset.run;
  runs.forEach((row) =>
    row
      .querySelector("a")
      ?.setAttribute("aria-current", String(chosen === row)),
  );
  document
    .querySelectorAll<HTMLElement>("[data-view]")
    .forEach((fig) => (fig.hidden = fig.dataset.view !== id));
  document
    .querySelectorAll<HTMLElement>("[data-method]")
    .forEach((el) => el.classList.toggle("current", el.dataset.method === id));
  if (marker && chosen.dataset.position) {
    marker.hidden = false;
    marker.style.left = chosen.dataset.position + "%";
  }
}
window.addEventListener("hashchange", readRun);
readRun();
