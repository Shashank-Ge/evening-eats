import { site } from '../data/site'
import type { ReservationRequest } from '../services/api'
import { slotsForDate } from './hours'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export type ReservationErrors = Partial<Record<keyof ReservationRequest, string>>

/** Today's date in the restaurant's timezone, yyyy-mm-dd */
export function todayISO(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86_400_000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: site.timezone }).format(d)
}

/** Indian mobile or landline, with or without +91, spaces or dashes; or any +country number. */
export function isValidPhone(raw: string) {
  const digits = raw.replace(/[\s\-()]/g, '')
  if (/^(\+91|0)?[6-9]\d{9}$/.test(digits)) return true
  if (/^(\+91|0)?\d{10}$/.test(digits)) return true
  return /^\+\d{8,15}$/.test(digits)
}

export function validateReservation(v: ReservationRequest): ReservationErrors {
  const e: ReservationErrors = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!isValidPhone(v.phone)) e.phone = 'Please enter a valid phone number, e.g. 98765 43210.'

  const min = todayISO()
  const max = todayISO(site.booking.maxDaysAhead)
  if (!v.date) e.date = 'Please choose a date.'
  else if (v.date < min) e.date = 'That date has already passed.'
  else if (v.date > max) e.date = `We take bookings up to ${site.booking.maxDaysAhead} days ahead.`
  else if (slotsForDate(v.date).length === 0) e.date = 'We are closed on that day. Please pick another date.'

  if (!v.time) e.time = 'Please choose a time.'
  else if (v.date && !slotsForDate(v.date).includes(v.time)) e.time = 'Please pick one of the available times.'
  else if (v.date === min) {
    const [h, m] = v.time.split(':').map(Number)
    const now = new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
    const [nh, nm] = now.split(':').map(Number)
    if (h * 60 + m < nh * 60 + nm + 30) e.time = 'That time is too soon. Please choose a later slot.'
  }

  if (!Number.isInteger(v.guests) || v.guests < site.booking.minGuests || v.guests > site.booking.maxGuests)
    e.guests = `Online bookings are for ${site.booking.minGuests} to ${site.booking.maxGuests} guests.`
  if (v.requests.length > 500) e.requests = 'Please keep special requests under 500 characters.'
  return e
}
