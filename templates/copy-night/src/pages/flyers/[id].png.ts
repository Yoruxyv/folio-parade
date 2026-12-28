import {entries} from '../../lib/catalog'
import {printPlate} from '../../lib/press'
import type {GetStaticPaths, InferGetStaticPropsType} from 'astro'

export const getStaticPaths=(()=>entries.map(row=>({params:{id:row.p.id}, props:{row}}))) satisfies GetStaticPaths
type Props=InferGetStaticPropsType<typeof getStaticPaths>

export async function GET({props}:{props:Props}) {
  const file=await printPlate(props.row)
  return new Response(new Uint8Array(file),{headers:{'Content-Type':'image/png'}})
}
