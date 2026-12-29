import type { Selection } from "./data/routes";

const desk = document.querySelector<HTMLElement>(".desk")!;
const routes: Selection[] = JSON.parse(desk.dataset.routes!);
const jobs = document.querySelectorAll<HTMLButtonElement>("[data-job]");
const district = document.querySelector<HTMLSelectElement>("#district")!;
const service = document.querySelector<HTMLSelectElement>("#service");
const result = document.querySelector<HTMLElement>("#result")!;
const draft = document.querySelector<HTMLTextAreaElement>("#draft")!;
const request = document.querySelector<HTMLDetailsElement>("#request")!;
const feedback = document.getElementById("feedback")!;
const set = (id: string, text?: string) => { document.getElementById(id)!.textContent = text || ""; };
// Reuse the initial server-rendered question when the selection resets.
const pendingTitle = document.getElementById("decision")!.textContent;
const pendingNote = document.getElementById("note")!.textContent;
let current: Selection;
let revision = 0;

function show(route: Selection, animate = true) {
  current = route;
  revision++;
  district.value = route.area;
  set("district-label", district.selectedOptions[0].text);
  if (service) {
    service.value = route.service;
    set("service-label", service.selectedOptions[0].text);
  }
  for (const job of jobs) {
    const selected = job.dataset.job === route.service;
    job.setAttribute("aria-pressed", String(selected));
    if (selected) set("job-detail", job.querySelector("small")?.textContent || "");
  }
  const answer = "message" in route ? route : undefined;
  set("route", route.label);
  set("decision", answer?.title ?? pendingTitle);
  set("note", answer?.note ?? pendingNote);
  set("bring", answer?.bring);
  set("feedback");
  result.dataset.status = route.status;
  draft.value = answer?.message ?? "";
  request.hidden = !answer;
  request.open = false;
  result.getAnimations().forEach(a => a.cancel());
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    result.animate([{transform:"translateY(-4px)"},{transform:"translateY(0)"}], {duration:180,easing:"ease-out"});
  }
}

function select(route: Selection) {
  if (current === route && location.hash === "#" + route.id) return;
  show(route);
  try {
    history.pushState(null, "", "#" + route.id);
  } catch {
    location.hash = route.id;
  }
}

function choose(job: string) {
  select(routes.find(r => r.service === job && r.area === district.value)!);
}
function jump(focus = false) {
  if (focus) (service?.offsetWidth ? service : document.querySelector<HTMLElement>('[aria-pressed="true"]') || district).focus({preventScroll: true});
  document.getElementById("check")!.scrollIntoView();
}
function restore() {
  const id = location.hash.slice(1);
  const match = routes.find(r => r.id === id);
  if (!id || id.startsWith("visit-")) show(match ?? routes[0], false);
  if (id.startsWith("visit-")) requestAnimationFrame(() => jump());
}

for (const job of jobs) job.addEventListener("click", () => choose(job.dataset.job!));
service?.addEventListener("change", () => choose(service.value));
district.addEventListener("change", () => choose(current.service));
for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-link]")) {
  link.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    select(routes.find(r => r.id === link.hash.slice(1))!);
    jump(true);
  });
}

draft.addEventListener("input", () => { revision++; set("feedback"); });
document.getElementById("copy")!.addEventListener("click", async () => {
  const attempt = ++revision;
  if (!draft.value.trim()) {
    feedback.textContent = "Enter an enquiry before copying.";
    draft.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(draft.value);
    if (attempt === revision) feedback.textContent = "Copied. Paste into your own message.";
  } catch {
    if (attempt !== revision) return;
    draft.focus();
    draft.select();
    feedback.textContent = "Copy the selected text with your keyboard or device menu.";
  }
});
show(routes[0], false);
desk.inert = false;
restore();
window.addEventListener("hashchange", restore);
window.addEventListener("pageshow", restore);
