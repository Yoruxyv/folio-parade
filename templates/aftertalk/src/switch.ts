const all = Array.from(document.querySelectorAll<HTMLElement>('.issue'))
const rail = Array.from(document.querySelectorAll<HTMLAnchorElement>('#editions > a'))
const title = document.title
let current = all[0]

function navigate(initial = false) {
  const hash = location.hash.slice(1)
  const target = document.getElementById(hash)
  const issue = target?.closest<HTMLElement>('.issue') ?? (hash ? current : all[0])
  for (const [index,item] of all.entries()) {
    item.hidden = item !== issue
    if (item === issue) rail[index]?.setAttribute('aria-current','page')
    else rail[index]?.removeAttribute('aria-current')
  }
  current = issue
  document.body.classList.toggle('archived',issue.classList.contains('past'))
  document.title = hash && target?.dataset.title ? target.dataset.title+' · '+title : title
  if (target) {
    target.focus({preventScroll:true})
    if (target===issue) window.scrollTo(0,0)
    else target.scrollIntoView({block:target.matches('.session')?'center':'start'})
  } else if (!initial) window.scrollTo(0,0)
}
document.documentElement.classList.add('enhanced')
navigate(true)
window.addEventListener('hashchange',()=>navigate())
document.addEventListener('click',ev=>{
  const link = (ev.target as Element).closest('a')
  if (link && link.hash && link.hash===location.hash) {ev.preventDefault();navigate()}
})

const locale = document.documentElement.dataset.locale
const local = new Intl.DateTimeFormat().resolvedOptions().timeZone
const switches = Array.from(document.querySelectorAll<HTMLSelectElement>('.switch select'))
function changeTime(mode: string) {
  for (const control of switches) {
    control.value=mode
    const zone = mode==='venue' ? control.dataset.zone! : mode==='UTC' ? 'UTC' : local
    const sheet = control.closest('.sheet')!
    const day = new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:zone})
    const time = new Intl.DateTimeFormat(locale,{hourCycle:'h23',hour:'2-digit',minute:'2-digit',timeZone:zone})
    const rows = Array.from(sheet.querySelectorAll<HTMLElement>('.hours'))
    const first = day.format(new Date(rows[0].dataset.start!))
    sheet.querySelector('.zone')!.textContent=mode==='venue'?'':'Session times in '+zone+' · Venue details above stay in venue time.'
    for (const row of rows) {
      const a = new Date(row.dataset.start!), b = new Date(row.dataset.end!)
      row.querySelector('.dayline')!.textContent= mode!=='venue' || first!==day.format(a) ? day.format(a) : ''
      row.querySelector('.endline')!.textContent= day.format(a)===day.format(b) ? '' : ' · ends '+day.format(b)
      const [start,end]=row.querySelectorAll('time')
      start.textContent=time.format(a)
      end.textContent=time.format(b)
    }
  }
}
for (const control of switches) {
  control.parentElement!.hidden=false
  control.addEventListener('change',()=>changeTime(control.value))
}
changeTime('venue')

for (const button of document.querySelectorAll<HTMLButtonElement>('.actions button')) {
  button.hidden=false
  button.addEventListener('click',async()=>{
    const row=button.closest('li')!
    const message=row.querySelector<HTMLElement>('.notice')!
    const field=row.querySelector('input')!
    const fragment='#'+row.id
    const web=/^https?:$/.test(location.protocol)
    const link=web ? new URL(fragment,location.href).href : fragment
    field.hidden=true
    try {
      await navigator.clipboard.writeText(link)
      message.textContent=web?'Session link copied.':'Session fragment copied for this offline preview.'
    } catch {
      message.textContent=web?'Select and copy this link.':'Select and copy this session fragment for the offline preview.'
      field.value=link
      field.hidden=false
      field.select()
    }
  })
}
function refreshDeadlines(){
  document.querySelectorAll<HTMLElement>('[data-closes]').forEach(link=>{
    if (Date.parse(link.dataset.closes!)<=Date.now()) link.replaceWith('Registration closed')
  })
}
refreshDeadlines()
window.addEventListener('pageshow',refreshDeadlines)
document.addEventListener('visibilitychange',refreshDeadlines)
if(document.querySelector('[data-closes]')) window.setInterval(refreshDeadlines,30000)
