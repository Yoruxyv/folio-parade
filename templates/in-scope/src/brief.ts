const builder = document.querySelector<HTMLElement>('#builder')!
const tools = document.querySelector<HTMLElement>('.tools')!
const contactCase = document.querySelector<HTMLDetailsElement>('#work')
const papers = Array.from(document.querySelectorAll<HTMLElement>('[data-page]'))
const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-options]'))
const count = document.getElementById('count')!
const link = count.querySelector('a')!
const feedback = document.getElementById('feedback')!
const manual = document.querySelector<HTMLElement>('.manual')!
const fallback = document.querySelector<HTMLTextAreaElement>('#text')!
const controls = Array.from(builder.querySelectorAll<HTMLInputElement>('input'))
const reset = builder.querySelector<HTMLButtonElement>('.clear')!
const drafts = Array.from(builder.querySelectorAll('textarea'))
let current = papers[0]
let generation=0

// All approved language lives in the rendered sheet. Only the note accepts user text.
function update() {
  // Switching services keeps drafts, so include the other services too.
  reset.disabled = controls.every(input=>input.checked===input.defaultChecked) &&
    drafts.every(note=>note.value===note.defaultValue)
  generation++
  feedback.textContent=''
  manual.hidden=true
  fallback.value=''
  const active = controls.find(input=>input.name==='service' && input.checked)?.value ?? papers[0].dataset.page
  for (const paper of papers) paper.hidden=paper.dataset.page!==active
  for (const group of groups) group.hidden=group.dataset.options!==active
  current = papers.find(paper=>!paper.hidden)!
  const group = groups.find(group=>!group.hidden)!
  const choice = group.querySelector<HTMLInputElement>('input[type=radio]:checked')?.value
  for (const response of current.querySelectorAll<HTMLElement>('[data-response]')) {
    response.hidden=response.dataset.response!==choice
  }
  const requests = new Set(Array.from(group.querySelectorAll<HTMLInputElement>('input[type=checkbox]:checked'),el=>el.value))
  for (const item of current.querySelectorAll<HTMLElement>('[data-option]')) {
    item.hidden=!requests.has(item.dataset.option!)
  }
  const empty = current.querySelector<HTMLElement>('.empty')
  if (empty) empty.hidden=requests.size>0
  const notes = current.querySelector<HTMLElement>('.notes')
  if (notes) {
    const text=group.querySelector('textarea')!.value.trim()
    notes.hidden=!text
    notes.querySelector('.notes-content')!.textContent=text
  }
  const margin = current.querySelector<HTMLElement>('.margin')!
  margin.hidden = !margin.querySelector('.base-question,.requests,.notes:not([hidden])')
  const hasRequests = Boolean(empty)
  count.hidden = !hasRequests
  const summary=requests.size+' optional request'+(requests.size===1?'':'s')
  link.href='#discuss-'+active
  if(link.textContent!==summary) link.textContent=summary
  const minimal = !group.querySelector('input,textarea') && papers.length===1
  builder.hidden=minimal
  document.querySelector<HTMLElement>('.intro')!.textContent=minimal?
    'Review the offer and keep a copy for our first conversation.' :
    !hasRequests ? (papers.length===1 ? 'Review the details and keep a copy for our first conversation.' : 'Choose a service and review the details before our first conversation.') :
    papers.length===1 ? 'Flag any requests and keep the brief for our first conversation.' :
    'Choose a service and flag any requests. Keep the brief for our first conversation.'
  document.querySelector<HTMLElement>('.back')!.hidden=minimal
}

builder.addEventListener('input',update)
reset.addEventListener('click',()=>{
  for(const input of controls) input.checked=input.defaultChecked
  for(const note of drafts) note.value=note.defaultValue
  update()
})
tools.querySelector('.print')!.addEventListener('click',()=>window.print())
tools.querySelector('.copy')!.addEventListener('click',async()=>{
  const before=++generation
  const text=Array.from(current.querySelectorAll<HTMLElement>('[data-line]'))
    .filter(line=>!line.closest('[hidden]'))
    .map(line=>line.textContent!.trim()).join('\n')
  manual.hidden=true
  try {
    await navigator.clipboard.writeText(text)
    if (before===generation) feedback.textContent='Brief copied. Nothing was sent.'
  } catch {
    if (before!==generation) return
    manual.hidden=false
    feedback.textContent='Clipboard unavailable. Copy the text manually.'
    fallback.value=text
    fallback.focus()
    fallback.select()
  }
})
function showCase() {
  if (contactCase && location.hash==='#work') contactCase.open=true
}
document.querySelector('a[href="#work"]')?.addEventListener('click',()=>{
  if(contactCase) contactCase.open=true
})
window.addEventListener('hashchange',showCase)
window.addEventListener('pageshow',update)
showCase()
update()
tools.hidden=false
