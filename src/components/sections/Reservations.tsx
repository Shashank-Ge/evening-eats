import { AnimatePresence, motion } from 'framer-motion'
import { useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { photos } from '../../data/images'
import { site } from '../../data/site'
import { formatTime, groupedHours, slotsForDate } from '../../lib/hours'
import { ease } from '../../lib/motion'
import { todayISO, validateReservation, type ReservationErrors } from '../../lib/validation'
import { isDemoMode, submitReservation, SubmitError, type ReservationRequest, type SubmitResult } from '../../services/api'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

const empty: ReservationRequest = { name: '', email: '', phone: '', date: '', time: '', guests: 2, requests: '' }

type Status = { state: 'idle' } | { state: 'submitting' } | { state: 'error'; message: string } | { state: 'done'; result: SubmitResult; req: ReservationRequest }

function nowMinutesInRestaurant() {
  const t = new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

function availableSlots(date: string) {
  const slots = slotsForDate(date)
  if (date !== todayISO()) return slots
  const cutoff = nowMinutesInRestaurant() + 30
  return slots.filter((s) => {
    const [h, m] = s.split(':').map(Number)
    return h * 60 + m >= cutoff
  })
}

const prettyDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export function Reservations() {
  const [values, setValues] = useState<ReservationRequest>(empty)
  const [errors, setErrors] = useState<ReservationErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ReservationRequest, boolean>>>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  const slots = useMemo(() => availableSlots(values.date), [values.date])
  const minDate = todayISO()
  const maxDate = todayISO(site.booking.maxDaysAhead)

  const set = <K extends keyof ReservationRequest>(key: K, value: ReservationRequest[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      if (key === 'date' && !availableSlots(next.date).includes(next.time)) next.time = ''
      if (touched[key] || Object.keys(errors).length) setErrors(validateReservation(next))
      return next
    })
  }

  const blur = (key: keyof ReservationRequest) => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validateReservation(values))
  }

  const show = (key: keyof ReservationRequest) => (touched[key] ? errors[key] : undefined)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validateReservation(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, date: true, time: true, guests: true, requests: true })
    const firstBad = (Object.keys(errs) as (keyof ReservationRequest)[])[0]
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"]`)?.focus()
      return
    }
    setStatus({ state: 'submitting' })
    try {
      const req = { ...values, name: values.name.trim(), email: values.email.trim(), requests: values.requests.trim() }
      const result = await submitReservation(req)
      setStatus({ state: 'done', result, req })
      requestAnimationFrame(() => resultRef.current?.focus())
    } catch (err) {
      setStatus({ state: 'error', message: err instanceof SubmitError ? err.message : 'Something went wrong. Please try again, or call us.' })
    }
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setStatus({ state: 'idle' })
  }

  const busy = status.state === 'submitting'

  return (
    <section id="reservations" aria-labelledby="reservations-title" className="grain relative bg-forest py-24 text-cream sm:py-32 lg:py-40">
      <div className="container-x relative z-10 grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionIntro index="VI" eyebrow="Reservations" tone="dark">
            <SplitHeading
              id="reservations-title"
              lines={['Your table,', 'kept for the evening.']}
              italicLine={1}
              className="mt-8 font-serif text-h2 font-light"
            />
          </SectionIntro>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-cream/75">
              Tables are released {site.booking.maxDaysAhead} days ahead and tend to go quickly. We seat parties of {site.booking.minGuests} to {site.booking.maxGuests}. We hold tables for fifteen minutes past the booking time. {site.booking.largeGroupNote}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 hidden aspect-[16/10] lg:block">
            <SmartImage photo={photos.reserveTable} sizes="38vw" maxWidth={1200} className="h-full w-full" />
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid gap-8 border-t border-cream/15 pt-8 text-sm sm:grid-cols-[1.3fr_1fr]">
              <div>
                <dt className="eyebrow text-cream/50">Hours</dt>
                <dd className="mt-3 space-y-1 text-cream/80">
                  {groupedHours().map((h) => (
                    <p key={h.days} className="flex justify-between gap-4">
                      <span>{h.days}</span>
                      <span className="tabular-nums">{h.hours}</span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-cream/50">By phone</dt>
                <dd className="mt-3 space-y-1 text-cream/80">
                  <a href={site.contact.phoneHref} className="link-line">{site.contact.phoneDisplay}</a>
                  <p>
                    <a href={`mailto:${site.contact.reservationsEmail}`} className="link-line break-all">{site.contact.reservationsEmail}</a>
                  </p>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {isDemoMode && (
            <p className="mb-8 flex gap-3 border border-brass-soft/40 bg-brass/10 px-4 py-3 text-sm text-cream/85">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brass-soft" />
              <span>
                <strong className="font-semibold text-cream">Demo booking form.</strong> Requests made here are not sent to the restaurant and do not reserve a table. To book for real, please call us.
              </span>
            </p>
          )}

          <AnimatePresence mode="wait" initial={false}>
            {status.state === 'done' ? (
              <motion.div
                key="done"
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className="border border-cream/20 p-7 outline-none sm:p-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease }}
              >
                <p className="eyebrow text-brass-soft">{status.result.mode === 'demo' ? 'Demo request received' : 'Request received'}</p>
                <h3 className="mt-4 font-serif text-h3">Thank you, {status.req.name.split(' ')[0]}.</h3>
                {status.result.mode === 'demo' ? (
                  <p className="mt-4 text-cream/80">
                    Your details passed every check, but this site is running in <strong className="text-cream">demo mode</strong>. Nothing was sent to the restaurant and{' '}
                    <strong className="text-cream">no table has been reserved</strong>. Please call {site.contact.phoneDisplay} to book.
                  </p>
                ) : (
                  <p className="mt-4 text-cream/80">
                    {status.result.message ??
                      `We have your request and will reply to ${status.req.email} to confirm availability. Your table is not confirmed until you hear from us.`}
                  </p>
                )}
                <dl className="mt-8 grid gap-4 border-t border-cream/15 pt-6 text-sm sm:grid-cols-2">
                  <Summary label="Date">{prettyDate(status.req.date)}</Summary>
                  <Summary label="Time">{formatTime(status.req.time)}</Summary>
                  <Summary label="Guests">{status.req.guests}</Summary>
                  {status.result.reference && <Summary label="Reference">{status.result.reference}</Summary>}
                </dl>
                <button type="button" onClick={reset} className="btn btn-outline-light mt-8">
                  <span>Make another request</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                aria-describedby="form-note"
                className="grid gap-x-8 gap-y-8 sm:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <Field label="Full name" error={show('name')} className="sm:col-span-2">
                  {(p) => (
                    <input {...p} data-field="name" type="text" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} placeholder="Your name" className="field" />
                  )}
                </Field>
                <Field label="Email" error={show('email')}>
                  {(p) => (
                    <input {...p} data-field="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} placeholder="you@example.com" className="field" />
                  )}
                </Field>
                <Field label="Phone" error={show('phone')}>
                  {(p) => (
                    <input {...p} data-field="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone')} placeholder="98765 43210" className="field" />
                  )}
                </Field>
                <Field label="Date" error={show('date')}>
                  {(p) => (
                    <input
                      {...p}
                      data-field="date"
                      type="date"
                      min={minDate}
                      max={maxDate}
                      value={values.date}
                      onChange={(e) => set('date', e.target.value)}
                      onBlur={() => blur('date')}
                      className="field [color-scheme:dark]"
                    />
                  )}
                </Field>
                <GuestStepper value={values.guests} onChange={(n) => set('guests', n)} error={show('guests')} />

                <fieldset className="sm:col-span-2" aria-describedby={show('time') ? 'time-error' : undefined}>
                  <legend className="field-label">Time</legend>
                  {!values.date ? (
                    <p className="border-b border-cream/30 py-2.5 text-cream/45">Choose a date to see available times.</p>
                  ) : slots.length === 0 ? (
                    <p className="border-b border-cream/30 py-2.5 text-cream/60">
                      {slotsForDate(values.date).length === 0 ? 'We are closed that day. Please pick another date.' : 'No more seatings today. Please pick another date.'}
                    </p>
                  ) : (
                    <div className="mt-1 flex flex-wrap gap-2" role="radiogroup" aria-label="Available times">
                      {slots.map((s, i) => {
                        const on = values.time === s
                        return (
                          <button
                            key={s}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            data-field={i === 0 ? 'time' : undefined}
                            onClick={() => {
                              set('time', s)
                              setTouched((t) => ({ ...t, time: true }))
                            }}
                            className={`min-h-11 min-w-[5.5rem] border px-3 text-sm tabular-nums transition-colors duration-300 ${
                              on ? 'border-brass bg-brass text-cream' : 'border-cream/25 text-cream/80 hover:border-cream/60 hover:text-cream'
                            }`}
                          >
                            {formatTime(s)}
                          </button>
                        )
                      })}
                    </div>
                  )}
                  {show('time') && (
                    <p id="time-error" className="field-error" role="alert">
                      {show('time')}
                    </p>
                  )}
                </fieldset>

                <Field label="Special requests (optional)" error={show('requests')} className="sm:col-span-2">
                  {(p) => (
                    <>
                      <textarea
                        {...p}
                        data-field="requests"
                        rows={3}
                        maxLength={600}
                        value={values.requests}
                        onChange={(e) => set('requests', e.target.value)}
                        onBlur={() => blur('requests')}
                        placeholder="Allergies, a birthday, a quiet corner, high chair…"
                        className="field resize-none"
                      />
                      <p className={`mt-1.5 text-right text-xs tabular-nums ${values.requests.length > 500 ? 'text-brass-soft' : 'text-cream/40'}`}>{values.requests.length} / 500</p>
                    </>
                  )}
                </Field>

                <div className="sm:col-span-2">
                  {status.state === 'error' && (
                    <p role="alert" className="mb-6 border-l-2 border-brass-soft pl-4 text-sm text-cream/90">
                      {status.message}
                    </p>
                  )}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" disabled={busy} aria-busy={busy} className="btn btn-primary w-full sm:w-auto">
                      <span className="inline-flex items-center gap-3">
                        {busy && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream" />}
                        {busy ? 'Sending request…' : 'Request a table'}
                      </span>
                    </button>
                    <p id="form-note" className="text-xs text-cream/50 sm:max-w-[16rem] sm:text-right">
                      {isDemoMode ? 'Demo only. No booking is made and no data leaves your browser.' : 'Your table is confirmed only when we reply.'}
                    </p>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Summary({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-cream/50">{label}</dt>
      <dd className="mt-1 font-serif text-xl">{children}</dd>
    </div>
  )
}

interface FieldProps {
  label: string
  error?: string
  className?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

function Field({ label, error, className = '', children }: FieldProps) {
  const id = useId()
  const errId = `${id}-err`
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': error ? errId : undefined })}
      {error && (
        <p id={errId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function GuestStepper({ value, onChange, error }: { value: number; onChange: (n: number) => void; error?: string }) {
  const { minGuests: min, maxGuests: max } = site.booking
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="field-label">
        Guests
      </label>
      <div className="flex items-center justify-between border-b border-cream/30">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Fewer guests" className="flex size-11 items-center justify-center text-xl text-cream/80 hover:text-cream disabled:opacity-30">
          −
        </button>
        <output id={id} data-field="guests" tabIndex={-1} aria-live="polite" className="font-serif text-2xl tabular-nums">
          {value} <span className="font-sans text-sm text-cream/60">{value === 1 ? 'guest' : 'guests'}</span>
        </output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="More guests" className="flex size-11 items-center justify-center text-xl text-cream/80 hover:text-cream disabled:opacity-30">
          +
        </button>
      </div>
      {error ? <p className="field-error" role="alert">{error}</p> : value === max && <p className="mt-2 text-xs text-cream/50">{site.booking.largeGroupNote}</p>}
    </div>
  )
}
