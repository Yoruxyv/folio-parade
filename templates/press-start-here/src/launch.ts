export {}
// Each photograph, caption and release link already works without script.
const find = <T extends HTMLElement = HTMLElement>(q: string, parent: ParentNode = document) =>
  Array.from(parent.querySelectorAll<T>(q))
const get = <T extends HTMLElement = HTMLElement>(q:string) => document.querySelector<T>(q)!
const hero = get('.hero')
const views = find('[data-view]')
const tiles = find('[data-pick]')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let view = 0

function show(n: number, focus = false) {
  if (views.length < 2) return
  const direction = n < view ? -1 : 1
  view = (n + views.length) % views.length
  const panel = views[view]
  views.forEach(v => v.hidden = v !== panel)
  tiles.forEach((t,i) => t.setAttribute('aria-pressed', String(i === view)))
  hero.classList.toggle('showing', !panel.matches('.vehicle'))
  const descriptions = find('.copy p')
  const active = view
  descriptions.forEach((p,i) => p.setAttribute('aria-hidden',String(i !== active)))
  if (!reduced.matches) {
    panel.getAnimations().forEach(a => a.cancel())
    const reverse = direction < 0
    const start = reverse ? '100% 0,125% 0,115% 100%,100% 100%' : '-35% 0,0 0,-20% 100%,-35% 100%'
    panel.animate([
      {clipPath:'polygon('+start+')',translate: (direction*-18)+'px 0'},
      {clipPath:'polygon(-1% 0,122% 0,102% 100%,-21% 100%)',translate:'0 0'},
    ], {duration:385, easing:'cubic-bezier(.24,.72,.32,1)'})
  }
  if (focus) tiles[view].focus({preventScroll:true})
  const strip = get('.strip')
  const distance = tiles[view].getBoundingClientRect().left - strip.getBoundingClientRect().left
  strip.scrollLeft += distance - (strip.clientWidth - tiles[view].clientWidth) / 2
  get('[data-live]').textContent = (view+1)+' of '+views.length+' · '+tiles[view].getAttribute('aria-label')+' · '+descriptions[active].textContent
}
tiles.forEach((t,i) => t.onclick = () => {
  const enlarge = views[i].querySelector<HTMLButtonElement>('[data-zoom]')
  if (i === view && enlarge && !enlarge.hidden) enlarge.click()
  else show(i)
})
get('[data-next]')?.addEventListener('click',()=>show(view+1))
get('[data-prev]')?.addEventListener('click',()=>show(view-1))
get('.selector')?.addEventListener('keydown',e=>{
  const to:Record<string,number> = {ArrowRight:view+1,ArrowLeft:view-1,Home:0,End:views.length-1}
  if (e.key in to) {e.preventDefault();show(to[e.key],true)}
})

const dialog = get<HTMLDialogElement>('dialog')
const original = find<HTMLImageElement>(".window img")
const large = get<HTMLImageElement>('.light img')
let current = 0
function zoom(n: number) {
  current = (n + original.length) % original.length
  const item = original[current]
  if (!item.isConnected) return
  const caption = find(".shot")[current]
  get('#zoom-title').textContent = caption.querySelector('h4')!.textContent
  get('[data-caption]').textContent = caption.querySelector('p')!.textContent
  get('.light p').hidden = true
  large.hidden = false
  large.alt = item.alt
  large.src = item.src
  if (!dialog.open) dialog.showModal()
}
large.onerror = () => {
  large.hidden = true
  const note = get('.light p')
  note.hidden = false
  note.textContent = 'Image unavailable. '+large.alt
}
if (typeof dialog.showModal === 'function') {
  find('[data-zoom]').forEach(t=>t.onclick = e=>{e.preventDefault();zoom(Number(t.dataset.zoom))})
  get('[data-close]').onclick = ()=>dialog.close()
  get('[data-back]')?.addEventListener('click',()=>zoom(current-1))
  get('[data-forward]')?.addEventListener('click',()=>zoom(current+1))
  dialog.addEventListener('keydown',e=>{
    if (e.key==='ArrowRight') zoom(current+1)
    if (e.key==='ArrowLeft') zoom(current-1)
  })
}
find('[data-swipe]').forEach(area => {
  let point: Touch | undefined
  area.addEventListener('touchstart',e=>point=e.touches.length===1?e.touches[0]:undefined,{passive:true})
  area.addEventListener('touchend',e=>{
    if (!point || e.touches.length) return
    const dx = point.clientX - e.changedTouches[0].clientX
    const dy = point.clientY - e.changedTouches[0].clientY
    point = undefined
    if (Math.abs(dx)<45 || Math.abs(dy)>Math.abs(dx)*.6) return
    if (dialog.open) zoom(current+Math.sign(dx))
    else show(view+Math.sign(dx))
  },{passive:true})
})

// An honest local list, only when the owner has no store link yet.
const wishlist = find('[data-wish]')
if (wishlist.length) {
  const key = 'wishlist:'+document.title
  let saved = false
  let persistent = true
  try { saved = localStorage.getItem(key)==='yes' } catch {persistent = false}
  function display() {
    for (const button of wishlist) {
      button.setAttribute('aria-pressed',String(saved))
      button.querySelector('span')!.textContent = saved ? 'Remove from wishlist' : 'Add to wishlist'
    }
    const note = document.querySelector('[data-sample]')
    if (note) note.textContent = 'Fictional game · '+(saved ? 'Saved ' : 'Wishlist ')+(persistent ? 'on this device' : 'for this visit only')
  }
  for (const button of wishlist) button.onclick = () => {
    saved = !saved
    try { if(saved) localStorage.setItem(key,'yes'); else localStorage.removeItem(key) }
    catch { persistent = false }
    display()
  }
  display()
}
find('[data-default]').forEach(a=>a.hidden = true)
find('[data-js]').forEach(a=>a.hidden = false)
find<HTMLImageElement>('img[src]').forEach(img=>{
  const failed = () => {
    img.hidden = true
    if (!img.alt) return
    if (img.classList.contains('lettering')) {
      img.parentElement!.append(img.alt)
      return
    }
    const box = img.parentElement!
    box.append('Image unavailable. '+img.alt)
    box.classList.add('unavailable')
    if (box instanceof HTMLAnchorElement) {
      box.removeAttribute('href')
      box.removeAttribute('aria-label')
      box.onclick=null
    }
    if (box.matches('.window') && original.length === 1) get('.revisit').hidden = true
    const control = img.closest('figure')?.querySelector<HTMLElement>('[data-zoom]')
    if (control?.tagName==='BUTTON') control.hidden=true
  }
  if(img.complete && !img.naturalWidth) failed()
  else img.addEventListener('error', failed, {once:true})
})

// Link the positions on the drawn bend to the three notes beside it.
const turns = find('[data-turn]')
if (turns.length && 'IntersectionObserver' in window) {
  const frames = find('.shot')
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) if (entry.isIntersecting) {
      const selected = frames.indexOf(entry.target as HTMLElement)
      turns.forEach((point,i)=>point.classList.toggle('on',selected===i))
    }
  },{rootMargin:'0px',threshold:.53})
  frames.forEach(el=>observer.observe(el))
}
