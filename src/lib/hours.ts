import { site, type OpeningHours } from '../data/site'

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

/** Current day and minutes in the restaurant's own timezone */
export function restaurantNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return { day: days.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function hoursFor(day: number): OpeningHours {
  return site.hours.find((h) => h.day === day)!
}

/** Close time in minutes from that day's midnight (past midnight -> >1440) */
function closeMin(h: OpeningHours) {
  if (!h.open || !h.close) return null
  const c = toMin(h.close)
  return c <= toMin(h.open) ? c + 1440 : c
}

export function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const hr = h % 12 === 0 ? 12 : h % 12
  return m ? `${hr}:${String(m).padStart(2, '0')} ${suffix}` : `${hr} ${suffix}`
}

export function formatRange(h: OpeningHours) {
  return h.open && h.close ? `${formatTime(h.open)} to ${formatTime(h.close)}` : 'Closed'
}

export interface OpenStatus {
  open: boolean
  label: string
}

export function openStatus(date = new Date()): OpenStatus {
  const { day, minutes } = restaurantNow(date)
  const today = hoursFor(day)
  const yesterday = hoursFor((day + 6) % 7)

  // Still open from last night's late close?
  const yClose = closeMin(yesterday)
  if (yClose && yClose > 1440 && minutes < yClose - 1440) {
    return { open: true, label: `Open now · until ${formatTime(yesterday.close!)}` }
  }
  const tClose = closeMin(today)
  if (today.open && tClose) {
    const o = toMin(today.open)
    if (minutes >= o && minutes < tClose) return { open: true, label: `Open now · until ${formatTime(today.close!)}` }
    if (minutes < o) return { open: false, label: `Opens today at ${formatTime(today.open)}` }
  }
  for (let i = 1; i <= 7; i++) {
    const h = hoursFor((day + i) % 7)
    if (h.open) return { open: false, label: `Opens ${i === 1 ? 'tomorrow' : h.label} at ${formatTime(h.open)}` }
  }
  return { open: false, label: 'Closed' }
}

/** Seating slots available on a given calendar date (yyyy-mm-dd) */
export function slotsForDate(isoDate: string): string[] {
  if (!isoDate) return []
  const [y, m, d] = isoDate.split('-').map(Number)
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  const h = hoursFor(day)
  const c = closeMin(h)
  if (!h.open || !c) return []
  const first = toMin(h.open)
  const last = c - site.booking.lastSeatingBeforeCloseMin
  return site.booking.slots.filter((s) => toMin(s) >= first && toMin(s) <= last)
}

/** Grouped hours for compact display, e.g. "Tue to Thu" */
export function groupedHours() {
  const order = [1, 2, 3, 4, 5, 6, 0].map(hoursFor)
  const groups: { days: string; hours: string }[] = []
  for (const h of order) {
    const range = formatRange(h)
    const last = groups[groups.length - 1]
    const short = h.label.slice(0, 3)
    if (last && last.hours === range) {
      last.days = `${last.days.split(' to ')[0]} to ${short}`
    } else groups.push({ days: short, hours: range })
  }
  return groups
}
