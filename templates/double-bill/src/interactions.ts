/** Direction is a real path. Keep the focus and the picture in place for same-pair changes. */
const page = document.documentElement
const turn = document.querySelector<HTMLAnchorElement>('a[data-reverse]')
// Keep ordinary links usable if a customized layout omits a direction.
function direction(index: number) {
 const goal = document.querySelector<HTMLElement>('.side-'+index+'[data-goal]')
 if(!goal) return
 const {next,from,fixed,path,title} = goal.dataset
 if(!next || !from || !path || !title) return
 const note = document.querySelector('.reason.side-'+index)?.textContent || ''
 return {next,from,fixed,path,title,note}
}
const forward = direction(0)
const reverse = direction(1)
const field = document.querySelector<HTMLInputElement>('#permalink')
const result = document.querySelector<HTMLElement>('#result')
const msg = document.querySelector<HTMLElement>('#status')
const local = page.dataset.offline
const shareLink = document.querySelector<HTMLAnchorElement>('[data-share]')
const share = document.querySelector<HTMLElement>('#share')
const dialog = document.querySelector<HTMLDialogElement>('dialog')
const initial = page.dataset.reverse==='true'
const original = location.pathname
function update(back:boolean, announce = true) {
 const current = back ? reverse : forward
 if(!current) return
 const {next,from,fixed,path,title,note} = current
 page.dataset.reverse = String(back)
 document.title = title
 document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
 document.querySelector('meta[property="og:description"]')?.setAttribute('content', note)
 document.querySelector('meta[name="description"]')?.setAttribute('content', from+' → '+next+'. '+note)
 if(fixed) document.querySelector('meta[property="og:url"]')?.setAttribute('content',fixed)
 const other = back ? forward : reverse
 if(other) turn?.setAttribute('href',other.path)
 if(field) field.value = local ? local + path : fixed || new URL(path, location.href).href
 if(result) result.textContent = local ? 'This link reopens the local review on this device.' : ''
 for (const a of document.querySelectorAll<HTMLAnchorElement>('.entry')) {
   if(!back && a.getAttribute('href') === path) a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 }
 document.querySelectorAll('details[open]').forEach(e=>e.removeAttribute('open'))
 if(announce && msg) msg.textContent = 'If you liked '+from+', try '+next+' next. '+note
}
update(initial,false)
turn?.addEventListener('click',event=>{
 if(event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented) return
 if(!forward || !reverse) return
 const path = page.dataset.reverse==='true' ? forward.path : reverse.path
 if (local) window.dispatchEvent(new CustomEvent('pairchange',{detail:path}))
 else {
   try { history.pushState(null,'',path) } catch { return }
 }
 event.preventDefault()
 update(page.dataset.reverse!=='true')
})
window.addEventListener('popstate',()=>{
 const back = location.pathname===original ? initial : location.pathname===reverse?.path
 if (back !== (page.dataset.reverse==='true')) update(back)
})

const form = share?.querySelector<HTMLElement>('.share-form')
if(share && form && field && result) {
 form.hidden=false
 if(shareLink && dialog && typeof dialog.showModal==='function') {
   dialog.append(share)
   shareLink.addEventListener('click',e=>{
     e.preventDefault()
     dialog.showModal()
     field.select()
   })
   dialog.addEventListener('close',()=>{ result.textContent=local?'This link reopens the local review on this device.':'' })
 }
 field.addEventListener('click',()=>field.select())
 document.querySelector('#copy')?.addEventListener('click',async()=>{
   try {
     await navigator.clipboard.writeText(field.value)
     result.textContent='Link copied.'
   } catch {
     field.focus()
     field.select()
     result.textContent='Link selected. Use your device’s Copy command.'
   }
 })
}
const search = document.querySelector<HTMLElement>('.search')
const input = search?.querySelector('input')
const count = document.querySelector<HTMLElement>('#count')
if(search && input && count) {
 const rows = [...document.querySelectorAll<HTMLElement>('#list li')]
 const normalize = (s:string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 search.hidden=false
 const filter = () => {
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
