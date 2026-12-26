// The new scene owns every label. Only a decorative copy of the departing
// photograph survives, and only until the new picture is ready to reveal.
const easing = "cubic-bezier(.22,.78,.23,1)";
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

export function shift(
  previous: HTMLElement,
  next: HTMLElement,
  outgoing?: string,
) {
  if (reduce.matches || typeof next.animate !== "function") return;
  const night = next.dataset.tone === "night";
  const direction = night ? 1 : -1;
  if (previous.dataset.tone !== next.dataset.tone) {
    next
      .querySelector(".awning")
      ?.animate(
        [{ transform: "translateY(-26%)" }, { transform: "translateY(0)" }],
        { duration: 285, easing },
      );
    next
      .querySelector(".seal")
      ?.animate(
        [
          { transform: "rotate(" + (9 - direction * 26) + "deg)" },
          { transform: "rotate(9deg)" },
        ],
        { duration: 340, easing },
      );
    next
      .querySelector(".brand")
      ?.animate(
        [
          { transform: "translateY(" + -4 * direction + "px)" },
          { transform: "none" },
        ],
        { duration: 235, easing },
      );
  } else {
    // A nearby branch serving the same menu should keep its storefront still.
    next
      .querySelector(".place")
      ?.animate([{ transform: "translateX(-5px)" }, { transform: "none" }], {
        duration: 185,
        easing,
      });
  }
  const picture = next.querySelector("picture");
  const target = picture?.querySelector("img");
  if (!picture || !target || !outgoing || outgoing === sourceOf(target)) return;
  const cover = new Image();
  cover.alt = "";
  cover.className = "leaving";
  cover.src = outgoing;
  picture.after(cover);
  const label = next.querySelector("figcaption");
  if (label) label.hidden = true;
  const reveal = () => {
    if (!cover.isConnected) return;
    if (label) label.hidden = false;
    if (reduce.matches) {
      cover.remove();
      return;
    }
    const wipe = cover.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(" + -101 * direction + "%)" },
      ],
      { duration: 275, easing: "cubic-bezier(.36,.07,.22,1)" },
    );
    wipe.onfinish = wipe.oncancel = () => cover.remove();
    label?.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: 95,
      duration: 145,
      fill: "backwards",
    });
  };
  if (target.complete || !target.decode) reveal();
  else {
    // A slow photo never holds up the content, focus or the service controls.
    const limit = window.setTimeout(() => {
      if (!cover.isConnected) return;
      cover.remove();
      if (label) label.hidden = false;
    }, 220);
    target.decode().then(
      () => {
        clearTimeout(limit);
        reveal();
      },
      () => {
        clearTimeout(limit);
        if (!cover.isConnected) return;
        cover.remove();
        if (label) label.hidden = false;
      },
    );
  }
}

export function sourceOf(img: HTMLImageElement) {
  const small = img.closest("picture")?.querySelector("source");
  return small && matchMedia(small.media).matches
    ? small.srcset
    : img.getAttribute("src");
}
