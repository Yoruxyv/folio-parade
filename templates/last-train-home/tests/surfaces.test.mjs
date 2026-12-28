// Run after npm run build. No browser test dependencies needed.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {basename} from 'node:path'

const dir='dist/_astro/'
const css=readdirSync(dir).filter(k=>k.endsWith('.css')).map(k=>readFileSync(dir+k,'utf8')).join('\n')
const paper=css.match(/\.pages\s*\{([^{}]*)\}/)?.[1]||''
test('the compiled reading surface is opaque even without its image',()=>{
  assert.match(paper,/background-color:\s*var\(--paper\)/)
  assert.match(paper,/background-image:\s*var\(--dust,\s*none\)/)
  assert.match(paper,/(^|;)color:\s*var\(--type\)/)
  assert.doesNotMatch(paper,/background\s*:/)
  assert.doesNotMatch(css,/\bbackground\s*:[^;{}]*var\(--dust/)
})
test('the exact SVG and its internal filter survive production bundling',()=>{
  const match=css.match(/--dust:\s*url\(["']?([^"')]+)["']?\)/)
  assert(match,'missing texture reference')
  assert.match(match[1],/\/grain\.[^/]+\.svg$/)
  const svg=readFileSync(dir+basename(match[1]),'utf8')
  assert.equal(svg,readFileSync('src/art/grain.svg','utf8'))
  assert.match(svg,/url\(#dust\)/)
})
test('core text has WCAG AA contrast on the untextured paper',()=>{
  const luminance=hex=>hex.match(/../g).map(v=>parseInt(v,16)/255)
    .map(s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4)
    .reduce((a,s,i)=>a+s*[.2126,.7152,.0722][i],0)
  const color=k=>css.match(new RegExp('--'+k+':\\s*#([a-f0-9]{6})','i'))[1]
  const a=luminance(color('type'))+.05,b=luminance(color('paper'))+.05
  assert(Math.max(a/b,b/a)>=4.5)
})
