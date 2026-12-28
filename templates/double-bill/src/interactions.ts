/** Direction is a real path. Keep the focus and the picture in place for same-pair changes. */
const page = document.documentElement
const turn = document.querySelector<HTMLAnchorElement>('a[data-reverse]')
const goals = [...document.querySelectorAll<HTMLElement>('[data-goal]')]
const field = document.querySelector<HTMLInputElement>('#permalink')!
const result = document.querySelector<HTMLElement>('#result')!
const msg = document.querySelector<HTMLElement>('#status')!
const local = page.dataset.offline
const shareLink = document.querySelector<HTMLAnchorElement>('[data-share]')!
const share = document.querySelector<HTMLElement>('#share')!
const dialog = document.querySelector<HTMLDialogElement>('dialog')!
const initial = page.dataset.reverse==='true'
const original = location.pathname
function update(back:boolean, announce = true) {
 const index = Number(back)
 const {next,from,fixed,path,title} = goals[index]!.dataset
 page.dataset.reverse = String(back)
 const note = document.querySelector('.reason.side-'+index)?.textContent || ''
 document.title = title!
 document.querySelector('meta[property="og:title"]')!.setAttribute('content', title!)
 document.querySelector('meta[property="og:description"]')!.setAttribute('content', note)
 document.querySelector('meta[name="description"]')!.setAttribute('content', from+' → '+next+'. '+note)
 if(fixed) document.querySelector('meta[property="og:url"]')?.setAttribute('content',fixed)
 if(turn) {
   turn.setAttribute('href',goals[1-index]!.dataset.path!)
   turn.setAttribute('aria-label','Reverse pairing. Start with '+next)
 }
 field.value = local ? local + path : fixed || new URL(path!, location.href).href
 result.textContent = local ? 'This link reopens the local review on this device.' : ''
 for (const a of document.querySelectorAll<HTMLAnchorElement>('.entry')) {
   if(!back && a.getAttribute('href') === path) a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 }
 document.querySelectorAll('details[open]').forEach(e=>e.removeAttribute('open'))
 if(announce) msg.textContent = 'If you liked '+from+', try '+next+' next. '+note
}
update(initial,false)
turn?.addEventListener('click',event=>{
 if(event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented) return
 const path=turn.getAttribute('href')!
 if (local) window.dispatchEvent(new CustomEvent('pairchange',{detail:path}))
 else {
   try { history.pushState(null,'',path) } catch { return }
 }
 event.preventDefault()
 update(page.dataset.reverse!=='true')
})
window.addEventListener('popstate',()=>{
 const back = location.pathname===original ? initial : location.pathname===goals[1]!.dataset.path
 if (back !== (page.dataset.reverse==='true')) update(back)
})

share.querySelector<HTMLElement>('.share-form')!.hidden=false
if(typeof dialog.showModal==='function') {
 dialog.append(share)
 shareLink.addEventListener('click',e=>{
   e.preventDefault()
   dialog.showModal()
   field.select()
 })
 dialog.addEventListener('close',()=>{ result.textContent=local?'This link reopens the local review on this device.':'' })
}
field.addEventListener('click',()=>field.select())
document.querySelector('#copy')!.addEventListener('click',async()=>{
 try {
   await navigator.clipboard.writeText(field.value)
   result.textContent='Link copied.'
 } catch {
   field.focus()
   field.select()
   result.textContent='Link selected. Use your device’s Copy command.'
 }
})
const search = document.querySelector<HTMLElement>('.search')
if(search) {
 const input = search.querySelector('input')!
 const rows = [...document.querySelectorAll<HTMLElement>('#list li')]
 const count = document.querySelector<HTMLElement>('#count')!
 const normalize = (s:string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 search.hidden=false
 function filter() {
   const query=normalize(input.value.trim())
   let found=0
   rows.forEach(row=>{
     row.hidden=!normalize(row.textContent || '').includes(query)
     if(!row.hidden)found++
   })
   count.textContent=!query?'':found?found+(found===1?' pair':' pairs'):'No matching pairs. Try another title.'
 }
 input.addEventListener('input',filter)
 filter()
}
document.querySelectorAll<HTMLImageElement>('.owner-art').forEach(image=>{
 const missing = () => { image.hidden=true }
 image.addEventListener('error',missing)
 if(image.complete && !image.naturalWidth) missing()
})
export {}
