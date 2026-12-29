// Each picture owns its loading state. A late response can only reveal its own
// screenshot, even when the selection has changed several times since.
function watch(picture: HTMLPictureElement, retry: HTMLButtonElement) {
  const image = picture.querySelector("img")!;
  image.addEventListener("load", async () => {
    try { await image.decode(); } catch {
      // A resize can replace the current candidate during decode.
      if (!image.complete || !image.naturalWidth) return;
    }
    picture.className = "ready";
  });
  image.addEventListener("error", () => {
    picture.className = "failed";
  });
  retry.addEventListener("click", () => {
    if (image.getClientRects().length) {
      picture.className = "";
      image.closest("a")!.focus({ preventScroll: true });
      image.setAttribute("src", image.getAttribute("src")!);
    }
  });
}

export function mountPreviews(collection: HTMLElement) {
  // Leave the large files in inert templates until the URL and width agree.
  const view = collection.classList.contains("mobile") ? "mobile" : "desktop";
  for (const source of collection.querySelectorAll<HTMLTemplateElement>(".cover template")) {
    const frame = source.closest(".frame")!;
    const retry = frame.querySelector<HTMLButtonElement>(".retry")!;
    for (const picture of source.content.querySelectorAll("picture")) {
      if (!frame.closest("article")!.hidden && picture.dataset.preview === view) {
        const hero = picture.querySelector("img")!;
        hero.fetchPriority = "high";
        hero.loading = "eager";
      }
      watch(picture, retry);
    }
    retry.hidden = false;
    source.replaceWith(source.content);
  }

  // Native lazy images can load the whole strip inside a scrolling container.
  const prints = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("near");
      prints.unobserve(entry.target);
    }
  }, { rootMargin: "120px" });
  document.querySelectorAll(".print").forEach(el => prints.observe(el));
}
