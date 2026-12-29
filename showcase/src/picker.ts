// A customizable select opens on ArrowDown. Keep closed-picker browsing
// consistent with the original toolbar and let the browser run the open menu.
for (const picker of document.querySelectorAll<HTMLSelectElement>("select.folio-picker")) {
  picker.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
    if (event.target !== picker || getComputedStyle(picker).appearance !== "base-select" || picker.matches(":open")) return;
    const last = picker.options.length - 1;
    let index = picker.selectedIndex;
    switch (event.key) {
      case "Home": index = 0; break;
      case "End": index = last; break;
      case "ArrowDown": index = Math.min(index + 1, last); break;
      case "ArrowUp": index = Math.max(index - 1, 0); break;
      default: return;
    }
    event.preventDefault();
    if (index === picker.selectedIndex) return;
    picker.selectedIndex = index;
    picker.dispatchEvent(new Event("input", { bubbles: true }));
    picker.dispatchEvent(new Event("change", { bubbles: true }));
  });
}
