// Leave the complete text open when scripting is unavailable. Run as soon as
// the index is parsed so collapsing it doesn't wait on the optical instrument.
const records = [...document.querySelectorAll(".record")];
function fold() {
  if (records.length > 1) for (const row of records) row.open = false;
}

function reveal() {
  if (location.hash === "#work") {
    fold();
    document.getElementById("work").scrollIntoView();
    return;
  }
  for (const row of records) {
    if (location.hash === "#" + row.id) row.open = true;
  }
}
for (const row of records) {
  const fragment = "#" + row.id;
  if (!row.hasAttribute("data-featured") && location.hash !== fragment)
    row.open = false;
  row.querySelector("summary").addEventListener("click", (event) => {
    // Native disclosure toggles, including Space/Enter, happen after click.
    // History changes here only for a deliberate selection, never on find.
    if (event.defaultPrevented) return;
    if (!row.open) {
      if (location.hash !== fragment) history.pushState(null, "", fragment);
    } else if (location.hash === fragment)
      history.replaceState(null, "", "#work");
  });
}
window.addEventListener("hashchange", reveal);
for (const a of document.querySelectorAll('.read[href^="#case-"]')) {
  a.addEventListener("click", () => {
    const row = document.getElementById(a.hash.slice(1));
    if (row) row.open = true;
  });
}
for (const link of document.querySelectorAll('a[href="#work"]')) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    fold();
  });
}
