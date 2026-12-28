const items = Array.from(document.querySelectorAll<HTMLElement>('.piece'))
const announcement=document.querySelector<HTMLElement>('.spoken')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const root=document.documentElement
const onPhone=()=>matchMedia('(max-width: 860px)').matches
let active=items[0]

function reset(item:HTMLElement, animated=false) {
  item.classList.remove('pulled','feed','returning')
  item.querySelector('.make')!.setAttribute('aria-expanded','false')
  if(animated) item.classList.add('returning')
}

function show(item:HTMLElement, animated=false) {
  for (const article of items) {
    article.hidden=article!==item
    article.classList.toggle('selected',article===item)
    article.classList.remove('change')
    reset(article)
  }
  active=item
  root.style.cssText=item.style.cssText
  item.classList.toggle('printable',!!item.querySelector('.save'))
  document.querySelectorAll('.piece.printable').forEach(other=>{
    if(other!==item)other.classList.remove('printable')
  })
  if(animated) item.classList.add('change')
}
function fromHash(){
  const id=location.hash.slice(1).replace(/^case-/,'')
  return items.find(x=>x.id===id)
}
function visitHash(){
  const next=fromHash()
  if(next && next!==active)show(next,true)
  if(!location.hash)show(items[0])
}
show(fromHash()??items[0])
window.addEventListener('hashchange',visitHash)

// The index and project keys share real local fragment destinations.
document.querySelectorAll<HTMLAnchorElement>('[data-key],.return').forEach(link=>{
  link.addEventListener('click',e=>{
    if(e.metaKey||e.altKey||e.shiftKey||e.ctrlKey||e.button!==0)return
    const next=items.find(item=>item.id===link.hash.slice(1))
    if(!next)return
    e.preventDefault()
    const fromKeys=link.hasAttribute('data-key')
    const keyboard=e.detail===0
    const changed=next!==active
    const lastKeyY=link.getBoundingClientRect().top
    if(changed)show(next,true)
    if(link.hash!==location.hash) {
      try{history.pushState(null,'',link.hash)}catch{location.hash=link.hash}
    }
    const key=next.querySelector<HTMLElement>('[data-key][aria-current]')
    if(!fromKeys) window.scrollTo({top:0})
    if(fromKeys && key && lastKeyY>0 && window.scrollY>0){
      window.scrollBy(0,key.getBoundingClientRect().top-lastKeyY)
    }
    if(keyboard)(fromKeys ? key : next.querySelector<HTMLElement>('h2'))?.focus({preventScroll:true})
    if(changed)announcement.textContent=next.querySelector('h2')!.textContent+' selected.'
  })
})

for(const item of items) {
  const make=item.querySelector<HTMLButtonElement>('.make')!
  const output=item.querySelector<HTMLElement>('.output')!
  const save=item.querySelector<HTMLAnchorElement>('.save')
  make.addEventListener('click',e=>{
    item.classList.remove('change','returning','feed')
    void item.offsetWidth
    item.classList.add('pulled','feed')
    make.setAttribute('aria-expanded','true')
    announcement.textContent=save?'Flyer ready to download or print.':'Private proof. Download and printing are disabled.'
    const action=save??item.querySelector<HTMLButtonElement>('.reset')!
    if(e.detail===0){
      // A landscape viewport can be shorter than the paper. Keep keyboard focus in sight.
      action.focus({preventScroll:true})
      action.scrollIntoView({block:'nearest',behavior:'instant'})
    }else if(onPhone()||output.getBoundingClientRect().bottom>window.innerHeight){
      const target=output.offsetHeight>innerHeight?item.querySelector<HTMLElement>('.tray')!:output
      target.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
    }
  })
  item.querySelector('.reset')!.addEventListener('click',()=>{
    reset(item,true)
    announcement.textContent='Flyer reset.'
    make.focus({preventScroll:true})
    make.scrollIntoView({block:'nearest',behavior:'instant'})
  })
  item.querySelector('.print')?.addEventListener('click',()=>window.print())
}

