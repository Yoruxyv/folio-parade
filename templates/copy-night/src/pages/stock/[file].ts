import {readFile} from 'node:fs/promises'
import type {GetStaticPaths} from 'astro'
import {entries} from '../../lib/catalog'

const images=new Map(entries.flatMap(e=>e.image&&e.p.image ? [[e.p.image.file,e.image] as const] : []))
const types:Record<string,string>={svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png'}

// Assets lacking display permission stay out of the production site.
export const getStaticPaths=(()=>Array.from(images.keys(),file=>({params:{file}}))) satisfies GetStaticPaths

export async function GET({params}:{params:{file:string}}) {
  const source=images.get(params.file)
  if(!source)return new Response(null,{status:404})
  const body=new Uint8Array(await readFile(source))
  return new Response(body,{headers:{'Content-Type':types[params.file.split('.').at(-1)!.toLowerCase()]}})
}
