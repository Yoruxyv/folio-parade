export {};
const classes = [...document.querySelectorAll<HTMLElement>("article[data-class-id]")];
const urgent = document.querySelector<HTMLAnchorElement>(".urgent")!;
const announce = document.querySelector("#announce")!;
const printButton = document.querySelector<HTMLButtonElement>(".print")!;
const inputs = (el: Element) => [...el.querySelectorAll<HTMLInputElement>("[data-task]")];
let current: HTMLElement | undefined;

function count(sheet: HTMLElement) {
  const tasks = inputs(sheet);
  const reset = sheet.querySelector<HTMLButtonElement>(".reset");
  if (reset) reset.disabled = !tasks.some(task=>task.checked);
  const task = tasks.filter(x=>x.dataset.required==="yes");
  const done = task.filter(x=>x.checked).length;
  const out = sheet.querySelector<HTMLElement>("[data-progress]");
  if (!out) return "Alternative available";
  out.hidden=false;
  const text = done===task.length ? "All required checks marked" : done+" of "+task.length+" required";
  out.textContent=text;
  return text;
}

function route(jump=true) {
  const target=document.getElementById(location.hash.slice(1));
  const article=target?.closest<HTMLElement>("article") ?? classes[0];
  const shared=article.contains(current??null);
  const selected=target?.closest<HTMLElement>("[data-sheet]") ??
    (target && shared && current ? current : article.querySelector<HTMLElement>("[data-sheet]")!);
  if(current!==selected){
    // Only carry completed IDs directly shared by the outgoing and incoming lists.
    const keep = new Set(shared && current ? inputs(current).filter(t=>t.checked).map(t=>t.dataset.task) : []);
    for(const t of inputs(selected)) t.checked=keep.has(t.dataset.task);
    for(const c of classes)c.hidden=c!==article;
    for(const s of article.querySelectorAll<HTMLElement>("[data-sheet]"))s.hidden=s!==selected;
    for(const a of article.querySelectorAll<HTMLElement>("[data-path]")){
      if(a.dataset.path===selected.dataset.sheet)a.setAttribute("aria-current","true");
      else a.removeAttribute("aria-current");
    }
    for(const link of document.querySelectorAll<HTMLAnchorElement>("[data-class]")){
      if(link.hash==="#"+article.id)link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    urgent.href="#help."+article.dataset.classId;
    const heading=selected.querySelector("h4")!.textContent;
    const message=count(selected);
    if (current) announce.textContent=heading+". "+message+". "+selected.querySelector(".routing p")!.textContent;
    current=selected;
  }
  if (jump && target) {
    target.scrollIntoView({block:"start"});
    if (target.tagName==="LI") target.querySelector("input")?.focus({preventScroll:true});
    if (target.tagName==="ASIDE") target.focus({preventScroll:true});
  }
}
document.addEventListener("click", e=>{
  if(e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const link=(e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-path],a[data-class]");
  if(!link)return;
  e.preventDefault();
  if(location.hash!==link.hash){
    try { history.pushState(null,"",link.hash); }
    catch { location.hash=link.hash; }
  }
  route(false);
});
document.addEventListener("change",e=>{
  if(current && e.target instanceof HTMLInputElement)announce.textContent=count(current);
});
for(const button of document.querySelectorAll<HTMLButtonElement>(".reset")){
  button.hidden=false;
  button.addEventListener("click",()=>{
    if(!current)return;
    for (const t of inputs(current))t.checked=false;
    announce.textContent="Cleared. "+count(current);
  });
}
printButton.hidden=false;
printButton.addEventListener("click",()=>window.print());
window.addEventListener("hashchange",()=>route());
window.addEventListener("pageshow",()=>{
  route(false);
  if (current) count(current);
});
route();
document.documentElement.classList.add("ready");
