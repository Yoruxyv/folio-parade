const player = document.querySelector("audio");
const button = document.querySelector<HTMLButtonElement>(".disc");
if (player && button) {
  const update = () => {
    button.setAttribute(
      "aria-label",
      player.paused ? "Play sample" : "Pause sample",
    );
    button.classList.toggle("playing", !player.paused);
  };
  const failed = () => {
    const msg = document.querySelector("#error");
    if (msg)
      msg.textContent = "Audio unavailable. Request a recording by email.";
  };
  button.hidden = false;
  player.hidden = true;
  player.addEventListener("play", () => {
    player.hidden = false;
    update();
  });
  player.addEventListener("pause", update);
  player.addEventListener("error", failed);
  button.addEventListener("click", () => {
    if (player.paused) player.play().catch(failed);
    else player.pause();
  });
  window.addEventListener("pagehide", () => player.pause());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) player.pause();
  });
}
