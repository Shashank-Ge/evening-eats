/**
 * Form submission services.
 *
 * With no backend configured (VITE_API_BASE_URL empty) the site runs in DEMO
 * mode: requests are validated, delayed briefly to mimic a network call and
 * kept only in this browser's localStorage. Nothing is sent to the
 * restaurant and no booking is made.
 *
 * To go live, set VITE_API_BASE_URL. The forms will then POST JSON to
 *   {base}/reservations   body: ReservationRequest
 *   {base}/newsletter     body: { email }
 * and expect a 2xx response with JSON { reference?: string, message?: string }.
 * Any non-2xx response with { message } is shown to the guest as the error.
 */

export interface ReservationRequest {
  name: string
  email: string
  phone: string
  date: string // yyyy-mm-dd
  time: string // HH:MM
  guests: number
  requests: string
}

export interface SubmitResult {
  mode: 'demo' | 'live'
  reference?: string
  message?: string
}

export class SubmitError extends Error {}

const base = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')
export const isDemoMode = base === ''

async function postJSON(path: string, body: unknown): Promise<SubmitResult> {
  let res: Response
  try {
    res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new SubmitError('We could not reach our booking system. Please check your connection and try again.')
  }
  const data = (await res.json().catch(() => ({}))) as { reference?: string; message?: string }
  if (!res.ok) throw new SubmitError(data.message ?? 'Something went wrong on our side. Please try again, or call us.')
  return { mode: 'live', ...data }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function storeDemo(key: string, value: unknown) {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[]
    list.push({ ...((value as object) ?? {}), at: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(list.slice(-20)))
  } catch {
    /* storage unavailable: demo still works */
  }
}

export async function submitReservation(req: ReservationRequest): Promise<SubmitResult> {
  if (!isDemoMode) return postJSON('/reservations', req)
  await wait(1400)
  storeDemo('ee-demo-reservations', req)
  const reference = `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
  return { mode: 'demo', reference }
}

export async function subscribeNewsletter(email: string): Promise<SubmitResult> {
  if (!isDemoMode) return postJSON('/newsletter', { email })
  await wait(900)
  storeDemo('ee-demo-newsletter', { email })
  return { mode: 'demo' }
}
