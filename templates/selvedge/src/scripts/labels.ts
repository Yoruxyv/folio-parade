const labels = Array.from(document.querySelectorAll("article"));
const links = document.querySelectorAll<HTMLAnchorElement>(".features a");
function select() {
  const current = labels.find((x) => location.hash === "#" + x.id);
  labels.forEach((el) => (el.hidden = el !== current));
  document.body.classList.toggle("detail", !!current);
  links.forEach((link) =>
    link.setAttribute(
      "aria-current",
      link.hash === location.hash ? "location" : "false",
    ),
  );
  if (current && matchMedia("(max-width:800px)").matches)
    current.scrollIntoView({ block: "start" });
}
if (links.length) {
  select();
  window.addEventListener("hashchange", select);
}
const printSheet = document.querySelector<HTMLButtonElement>(".print");
if (printSheet) {
  printSheet.hidden = false;
  printSheet.onclick = () => window.print();
}
