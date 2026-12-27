import type { APIRoute } from 'astro'
import { events, type Edition, type Session } from '../../data/events'
import { profile } from '../../data/profile'
import { talkID } from '../../programme'

export function getStaticPaths() {
  return events.filter(e => e.status === 'upcoming').flatMap(e =>
    e.sessions.map(s => ({params: {id: talkID(e,s)}, props: {e,s}})))
}

const stamp = (date: Date) => date.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/, 'Z')
const escapeText = (s: string) => s.replace(/[\\,;]/g, '\\$&').replace(/\r\n?|\n/g,'\\n')
// RFC 5545 folds by octet. Never split a UTF-8 character.
function fold(line: string) {
  let size=0, out=''
  for (const char of line) {
    const bytes = Buffer.byteLength(char)
    if (size+bytes>75) {out+='\r\n ';size=1}
    out+=char
    size+=bytes
  }
  return out
}
export const GET: APIRoute = ({props}) => {
  const {e,s} = props as {e: Edition; s: Session}
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aftertalk//Programme//EN',
    'BEGIN:VEVENT', 'UID:'+talkID(e,s)+'@'+profile.uidDomain,
    'DTSTAMP:'+stamp(new Date()),
    'DTSTART:'+stamp(new Date(s.start)), 'DTEND:'+stamp(new Date(s.end)),
    'SUMMARY:'+escapeText(s.title+' · '+profile.name),
    'LOCATION:'+escapeText(e.venue),
    'DESCRIPTION:'+escapeText([s.speaker,s.abstract,e.directions].filter(Boolean).join('\n')),
    'END:VEVENT', 'END:VCALENDAR',
  ]
  return new Response(lines.map(fold).join('\r\n')+'\r\n', {headers:{'Content-Type':'text/calendar; charset=utf-8'}})
}
