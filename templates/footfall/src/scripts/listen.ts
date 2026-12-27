const rows = [...document.querySelectorAll<HTMLElement>("article")];
const player = document.querySelector("audio");
const statusLine = document.querySelector<HTMLElement>("[role=status]");
let active = rows[0]!;
let token = 0;
function paint(state: string, playing = false) {
  if (statusLine) statusLine.textContent = state;
  const b = active.querySelector("button");
  if (b) {
    b.textContent = state === "Loading…" || playing ? "Stop" : "Play";
    b.setAttribute(
      "aria-label",
      b.textContent + " " + active.querySelector("h2")!.textContent,
    );
  }
  active.classList.toggle("playing", playing);
}
function stop() {
  token++;
  if (player) {
    player.pause();
    player.hidden = true;
    if (player.hasAttribute("src")) {
      player.removeAttribute("src");
      player.load();
    }
  }
  paint("");
}
function select(row: HTMLElement, update: boolean) {
  if (row !== active) stop();
  active = row;
  rows.forEach((r) => {
    r.dataset.active = r === row ? "yes" : "no";
    r.querySelector("h2 a")!.setAttribute("aria-current", String(r === row));
  });
  document
    .querySelectorAll<HTMLImageElement>("[data-material]")
    .forEach((el) => (el.hidden = el.dataset.material !== row.dataset.id));
  const anchor = row.querySelector("h2 a")!.getAttribute("href")!;
  if (update && location.hash !== anchor) location.hash = anchor;
}
function restore() {
  select(
    rows.find(
      (r) => r.querySelector("h2 a")!.getAttribute("href") === location.hash,
    ) ?? rows[0]!,
    false,
  );
}
window.addEventListener("hashchange", restore);
restore();
if (player) {
  const failed = () => {
    if (document.activeElement === player) active.querySelector("button")?.focus();
    player.hidden = true;
    paint("Unavailable · try the file link");
  };
  rows.forEach((row) => {
    const b = row.querySelector("button");
    const link = row.querySelector<HTMLAnchorElement>(".source a");
    if (!b || !link) return;
    b.hidden = false;
    b.addEventListener("click", () => {
      if (active === row && b.textContent === "Stop") {
        stop();
        return;
      }
      stop();
      select(row, true);
      const now = token;
      paint("Loading…");
      player.src = link.href;
      player.hidden = false;
      player.play().catch(() => {
        if (token === now) failed();
      });
    });
  });
  player.onplaying = () => {
    if (!player.paused) paint("Playing", true);
  };
  player.onpause = () => {
    if (player.paused && !player.ended && player.readyState > 0)
      paint("Paused");
  };
  player.onended = () => {
    if (player.ended) paint("Finished");
  };
  player.onerror = () => {
    if (player.error) failed();
  };
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (document.activeElement === player)
        active.querySelector("button")?.focus();
      stop();
    }
  });
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
}
