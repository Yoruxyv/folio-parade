// The entire plate is drawn during the static build. No canvas or remote fonts in the browser.
import {GlobalFonts, createCanvas, loadImage, Path2D, type SKRSContext2D} from '@napi-rs/canvas'
import {resolve} from 'node:path'
import {palettes} from '../data/types'
import {owner, type entries} from './catalog'
import {dies, grin, teeth, left, right} from './chip'

for(const [name,file] of [['Poster','Anton.ttf'],['Weight','ArchivoBlack.ttf'],['JP','jp-print.ttf']]) {
  if(!GlobalFonts.registerFromPath(resolve('src/fonts',file), name))
    throw new Error('Missing print face '+file)
}

const width=1240, height=1748 // A6 at 300 ppi
const black='#151416', paper='#fff4d9'

/** Staggered ink screen. Sample each cell once, varying spot radius with lightness. */
async function expose(c:SKRSContext2D, file:string, tone:string) {
  const pic=await loadImage(file)
  if(!pic.width || !pic.height) throw new Error('Cannot print '+file)
  const ratio=pic.width/pic.height
  const w=Math.min(1140,Math.round(590*ratio)),h=Math.min(590,Math.round(1140/ratio))
  const x=Math.floor((width-w)/2),y=Math.floor(1007-h/2)
  const step=11, samples=createCanvas(228,118), probe=samples.getContext('2d')
  probe.fillStyle=paper
  probe.fillRect(0,0,228,118)
  probe.drawImage(pic,0,0,228,118)
  const pixels=probe.getImageData(0,0,228,118).data
  c.save()
  c.beginPath()
  c.rect(x,y,w,h)
  c.clip()
  c.fillStyle=tone
  c.fillRect(x,y,w,h)
  for (let j=0;j<h+step;j+=step) {
    for(let i=(j/step)%2 ? -step/2 : 0;i<w+step;i+=step) {
      const px=Math.max(0,Math.min(227,Math.round(227*i/w)))
      const py=Math.min(117,Math.round(117*j/h))
      const k=(py*228+px)*4
      const v=(.25*pixels[k]+.55*pixels[k+1]+.2*pixels[k+2])/255
      c.fillStyle=v>.55?paper:black
      c.beginPath()
      c.arc(x+i,y+j,Math.max(.5,Math.min(7.2,15*Math.abs(v-.55))),0,2*Math.PI)
      c.fill()
    }
  }
  c.restore()
  c.strokeStyle=black
  c.lineWidth=9
  c.strokeRect(x,y,w,h)
}

export async function printPlate(entry:typeof entries[number]) {
  const {p, printImage, link, number}=entry
  const tone=palettes[p.palette].ink
  const canvas=createCanvas(width,height)
  const c=canvas.getContext('2d')
  const box=(color:string,x:number,y:number,w:number,h:number)=>{
    c.fillStyle=color;c.fillRect(x,y,w,h)
  }
  // Scale glyphs to measured ink bounds, so short and long names both fill the paper.
  function fit(text:string,x:number,y:number,w:number,h:number,color=black,face='Poster') {
    if(!text.trim())return
    c.save()
    c.font='240px '+face+',JP,sans-serif'
    const m=c.measureText(text)
    c.translate(x,y)
    c.scale(w/Math.max(1,m.actualBoundingBoxRight+m.actualBoundingBoxLeft),h/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
    c.fillStyle=color
    c.fillText(text,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)
    c.restore()
  }
  function imprint(x:number,y:number,diameter:number,angle:number,ink:string) {
    c.save()
    c.translate(x,y); c.rotate(angle);c.scale(diameter/200,diameter/200);c.translate(-100,-100)
    const rim=new Path2D(dies[owner.sticker])
    c.lineJoin='round'
    c.strokeStyle=paper;c.lineWidth=17;c.stroke(rim)
    c.fillStyle=ink;c.fill(rim);c.strokeStyle=black;c.lineWidth=6;c.stroke(rim)
    c.fillStyle=black
    for(const d of [left,right,grin]) c.fill(new Path2D(d))
    c.fillStyle=paper;c.fill(new Path2D(teeth))
    c.restore()
  }
  // Both plates meet on two registration targets. A short density ramp lets
  // the owner spot a washed-out ink or a crushed shadow in the printed copy.
  function target(x:number,y:number,r:number) {
    c.save()
    c.translate(x,y)
    c.strokeStyle=black
    c.lineWidth=4
    c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
    c.strokeStyle=tone
    c.beginPath();c.moveTo(-1.5*r,0);c.lineTo(1.5*r,0)
    c.moveTo(0,-1.5*r);c.lineTo(0,1.5*r);c.stroke()
    c.restore()
  }
  box(paper,0,0,width,height)
  // Perf line sits in the head margin, above the masthead.
  for(let i=0;i<41;i++) box(black,51+i*28,26,15,4)
  target(25,99,12)
  target(1215,99,12)
  box(black,47,53,1144,96)
  fit(owner.shop.toUpperCase(),69,74,426,54,paper,'Weight')
  for(let i=0;i<18;i++) {
    box(tone,546+i*24,77+(i%2)*24,24,24)
  }
  fit('Nº '+number,1021,75,141,51,paper,'Weight')
  const headline=entry.headline.toUpperCase()
  // Balance the two impressions at a word break, keeping every word.
  const words=headline.split(/\s+/)
  const glyphs=Array.from(new Intl.Segmenter().segment(headline),s=>s.segment)
  const blocks=words.length===1 && glyphs.length>14 ? glyphs : words
  const space=blocks===glyphs?'':' '
  let cut=1
  let imbalance=Infinity
  let offset=0
  for (let i=1;i<blocks.length;i++) {
    offset+=blocks[i-1].length+space.length
    const delta=Math.abs(2*offset-space.length-headline.length)
    if(delta<imbalance){ cut=i; imbalance=delta }
  }
  const top=blocks.slice(0,cut).join(space)
  const bottom=blocks.slice(cut).join(space) || top
  // The two impressions share a baseline, with a deliberately off-register shadow.
  c.save()
  c.transform(1,0,-.122,1,85,0)
  fit(top,43,193,1062,259,tone)
  fit(top,28,178,1062,259)
  fit(bottom,68,456,1073,233,black)
  fit(bottom,53,442,1073,233,tone)
  c.restore()
  if(printImage) {
    box(black,46,713,1148,584)
    for(let i=-6;i<60;i++){
      c.fillStyle=tone;c.fillRect(51+22*(i+6)%1122,718,7,574)
    }
    await expose(c,printImage,tone)
    imprint(1034,1193,322,.246,paper)
  } else {
    // Type-only edition, including when on-screen artwork cannot be reproduced.
    box(black,46,713,1148,584)
    c.save()
    c.beginPath();c.rect(46,713,1148,584);c.clip()
    c.translate(0,145);c.rotate(-.15)
    for(let i=0;i<3;i++)fit(i%2 ? top : bottom,-59,634+i*237,1240,224,i%2?tone:paper)
    c.restore()
    imprint(831,1014,588,.18,tone)
  }
  // Measure the footer independently from the abbreviated display line.
  function line(text:string,y:number,h:number,max=1113) {
    c.font=h+'px Weight,JP,sans-serif'
    const natural=c.measureText(text).width
    fit(text,60,y,Math.min(max,natural),Math.max(18,h*.72),black,'Weight')
  }
  const clusters=Array.from(new Intl.Segmenter().segment(p.name),s=>s.segment)
  const gap=clusters.length>46 ? 52 : 82
  if(clusters.length>46) {
    const mid=Math.ceil(clusters.length/2)
    // Preserve words where possible. Fall back to a grapheme boundary for unspaced text.
    const spaces=clusters.map((ch,i)=>ch===' '?i:-1).filter(i=>Math.abs(i-mid)<mid*.35)
    const split=spaces.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid))[0]??mid
    line(clusters.slice(0,split).join('').trim(),1343,48)
    line(clusters.slice(split).join('').trim(),1395,48)
  } else line(p.name,1343,76)
  const command=link && p.flyer?.includeCommand === true ? p.excerpt?.split('\n')[0]:undefined
  const credit=owner.name+'  /  '+p.role
  line(credit,1343+(gap===52?106:84),45,command?609:1113)
  if(command) fit(command,702,1343+(gap===52?106:84),470,30,black,'Weight')
  box(black,52,1507,1136,7)
  line(link?.label.toUpperCase() ?? 'PUBLIC PREVIEW',1544,38)
  const address=link?.destination ?? 'Export disabled'
  const run=Array.from(address)
  const rows=Math.ceil(run.length/57)
  const per=Math.ceil(run.length/rows)
  for(let i=0;i<rows;i++){
    line(run.slice(i*per,(i+1)*per).join(''),rows===1?1604:1587+36*i,rows===1?44:34)
  }
  box(tone,52,1671,683,22)
  c.save()
  for(let i=0;i<5;i++){
    c.globalAlpha=(5-i)/5
    box(tone,742+i*43,1671,37,22)
    box(black,1149-i*43,1671,37,22)
  }
  c.restore()
  // A fixed scattering of small paper flecks leaves text and address clear.
  let state=337
  function grain() {
    state=(Math.imul(1664525,state)+1013904223)>>>0
    return state/4294967296
  }
  c.save()
  c.fillStyle=paper
  for(let i=0;i<975;i++) {
    const x=56+grain()*1125,y=176+grain()*493
    c.globalAlpha=.14+grain()*.47
    c.beginPath()
    c.ellipse(x,y,1.2+grain()*3,.6+grain()*1.45,grain()*1.1-.75,0,Math.PI*2)
    c.fill()
  }
  c.restore()
  return canvas.toBuffer('image/png',{
    title:p.name, author:owner.name,
    description:p.role+' — '+p.summary,
    comment:JSON.stringify({name:p.name,headline,credit:owner.name,role:p.role,shop:owner.shop,command,destination:link?.destination ?? null, label:link?.label ?? null}),
    software:'Copy Night',resolution:300,
  })
}
