import {events, type Edition, type Session} from './data/events'
import {profile} from './data/profile'

export function format(iso: string, timeZone: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(profile.locale, {timeZone, ...options}).format(new Date(iso))
}
export const calendarDay = (iso: string, zone: string) =>
  format(iso, zone, {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'})
export const clock = (iso: string, zone: string) =>
  format(iso, zone, {hourCycle: 'h23', hour: '2-digit', minute: '2-digit'})
export function period(start: string, end: string, zone: string) {
  const a = calendarDay(start,zone), b = calendarDay(end,zone)
  return a+' · '+clock(start,zone)+' – '+(a === b ? '' : b+' · ')+clock(end,zone)
}
export const editionID = (edition: Edition) => 'edition-'+edition.id
export const talkID = (edition: Edition, session: Session) => editionID(edition)+'.'+session.id
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')

// Fail publication on impossible dates, missing offsets and DST mismatches.
function checkTime(iso: string, timeZone: string) {
  const d = new Date(iso)
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$/.test(iso) || !Number.isFinite(+d)) {
    throw new Error('Expected YYYY-MM-DDTHH:mm:ss±HH:mm in '+iso)
  }
  const parts = new Intl.DateTimeFormat('en-GB',{
    timeZone, year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23',
  }).formatToParts(d)
  const local = Object.fromEntries(parts.map(p=>[p.type,p.value]))
  const stamp = local.year+'-'+local.month+'-'+local.day+'T'+local.hour+':'+local.minute+':'+local.second
  if (stamp !== iso.slice(0,19)) throw new Error(iso+' does not match '+timeZone)
}
export function validate() {
  const ids = new Set<string>()
  function remember(key: string, value: string) {
    if (ids.has(key) || !/^[a-z0-9-]+$/.test(value)) throw new Error('Duplicate or invalid ID '+value)
    ids.add(key)
  }
  if (!events.length || !/^[\w.-]+$/.test(profile.uidDomain)) throw new Error('Provide an edition and a calendar domain')
  for (const e of events) {
    remember(editionID(e),e.id)
    if (!e.sessions.length) throw new Error('Missing talks for '+e.id)
    let last = 0
    for (const s of e.sessions) {
      remember(talkID(e,s),s.id)
      checkTime(s.start,e.zone)
      checkTime(s.end,e.zone)
      if (Date.parse(s.end)<=Date.parse(s.start) || last>Date.parse(s.start)) {
        throw new Error('Check talk length or order in '+e.id)
      }
      last = Date.parse(s.end)
      for (const r of s.resources ?? []) {
        if (!/^(https:\/\/|assets\/)/.test(r.href)) throw new Error('Use HTTPS or assets/ for '+r.href)
      }
    }
    if (e.status==='upcoming' && last<=Date.now()) console.warn('Review elapsed edition '+e.id)
    if (e.registration && e.status==='upcoming') {
      checkTime(e.registration.closes,e.zone)
      if (!e.registration.url.startsWith('https://')) throw new Error('Use HTTPS registration')
      if (Date.parse(e.registration.closes)>last) throw new Error('Registration ends after event')
      if (Date.parse(e.registration.closes)<=Date.now()) console.warn('Expired registration omitted for '+e.id)
    }
  }
}
