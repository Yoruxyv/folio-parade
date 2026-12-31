// Native selects can fire change while a keyboard user is still exploring.
// Keep the loaded page selected and move only the active descendant until commit.
export function enhancePicker() {
  const form = document.querySelector<HTMLFormElement>(".switcher form")!;
  const picker = document.querySelector<HTMLButtonElement>("#picker")!;
  const list = form.querySelector<HTMLElement>(".choices")!.cloneNode(true) as HTMLElement;
  const options = [...list.querySelectorAll("button")];
  const current = options.findIndex(option => option.disabled);
  if (current < 0) return;

  list.id = "previews";
  list.hidden = true;
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", "Templates");
  options.forEach((option, index) => {
    option.id = "preview-" + index;
    option.disabled = false;
    option.type = "button";
    option.tabIndex = -1;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(index === current));
    option.onmousedown = event => event.preventDefault();
    // Use the committing action, even if the list opened by another method.
    // Keyboard and assistive activations can send a click with no click count.
    option.onclick = event => commit(index, event.detail === 0);
  });

  let active = current;
  let search = "";
  let typed = 0;
  function highlight(index: number) {
    options[active].removeAttribute("data-active");
    active = index;
    const option = options[active];
    const opening = list.hidden;
    list.hidden = false;
    picker.setAttribute("aria-expanded", "true");
    picker.setAttribute("aria-activedescendant", option.id);
    option.dataset.active = "";
    // Scroll the list only, never the preview or its host page.
    if (opening) {
      const above = Math.floor(list.clientHeight / option.offsetHeight / 2);
      list.scrollTop = option.offsetTop - above * option.offsetHeight - 5;
    } else if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop - 5;
    else if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight + 5;
  }
  function close() {
    list.hidden = true;
    picker.setAttribute("aria-expanded", "false");
    picker.removeAttribute("aria-activedescendant");
    search = "";
    options[active].removeAttribute("data-active");
    active = current;
  }
  function commit(index: number, restoreFocus: boolean) {
    if (list.hidden) return;
    close();
    if (index === current) {
      picker.focus({ preventScroll: true });
      return;
    }
    const url = new URL(location.href);
    url.pathname = new URL(options[index].formAction).pathname;
    url.hash = restoreFocus ? picker.id : "";
    location.assign(url);
  }

  picker.onclick = () => {
    picker.focus({ preventScroll: true });
    if (list.hidden) highlight(current);
    else close();
  };
  picker.onkeydown = event => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;
    if (key === "Tab") return close();
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (!event.repeat) {
        if (list.hidden) highlight(current);
        else commit(active, true);
      }
      return;
    }
    if (key === "Escape" && !list.hidden) {
      event.preventDefault();
      return close();
    }
    const last = options.length - 1;
    let next = active;
    switch (key) {
      case "Home": next = 0; break;
      case "End": next = last; break;
      case "ArrowUp": next = Math.max(0, active - 1); break;
      case "ArrowDown": next = Math.min(last, active + 1); break;
      default: {
        if (key.length !== 1) return;
        const letter = key.toLowerCase();
        if (event.timeStamp - typed > 700) search = "";
        typed = event.timeStamp;
        search = search === letter ? letter : search + letter;
        const start = active + Number(search.length === 1);
        for (let i = 0; i < options.length; i++) {
          const index = (start + i) % options.length;
          if (options[index].textContent.trim().toLowerCase().startsWith(search)) {
            next = index;
            break;
          }
        }
      }
    }
    event.preventDefault();
    if (key.length > 1) search = "";
    highlight(next);
  };

  const host = form.parentElement!;
  document.addEventListener("pointerdown", event => {
    if (!list.hidden && !host.contains(event.target as Node)) close();
  }, true);
  host.addEventListener("focusout", event => {
    if (!host.contains(event.relatedTarget as Node | null)) close();
  });
  window.addEventListener("blur", close);
  window.addEventListener("pagehide", close);
  const focused = form.contains(document.activeElement);
  form.replaceWith(list);
  picker.hidden = false;
  if (focused || location.hash === "#" + picker.id) picker.focus({ preventScroll: true });
}
