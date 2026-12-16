import { useState, type FormEvent } from 'react'
import { nav, site } from '../../data/site'
import { groupedHours } from '../../lib/hours'
import { EMAIL_RE } from '../../lib/validation'
import { isDemoMode, subscribeNewsletter, SubmitError } from '../../services/api'
import { Wordmark } from '../ui/Wordmark'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="grain relative overflow-hidden bg-forest-deep text-cream">
      <div className="container-x relative z-10 pt-20 sm:pt-28">
        <div className="grid gap-14 border-b border-cream/10 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-serif text-h2 leading-tight">
              Stay for <span className="italic text-brass-soft">dessert.</span>
            </p>
            <p className="mt-4 max-w-sm text-cream/65">
              A short letter each season: new menus, special evenings and the occasional recipe. No more than four a year.
            </p>
            <Newsletter />
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <h2 className="eyebrow text-cream/45">Explore</h2>
            <ul className="mt-5 space-y-2.5">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-line text-cream/80 hover:text-cream">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-cream/45">Visit</h2>
            <address className="mt-5 space-y-1 not-italic text-cream/80">
              {site.contact.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <span className="block">{site.contact.city}</span>
            </address>
            <ul className="mt-5 space-y-1.5 text-cream/80">
              <li><a href={site.contact.phoneHref} className="link-line">{site.contact.phoneDisplay}</a></li>
              <li><a href={`mailto:${site.contact.email}`} className="link-line break-all">{site.contact.email}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-cream/45">Hours</h2>
            <dl className="mt-5 space-y-2 text-sm text-cream/80">
              {groupedHours().map((h) => (
                <div key={h.days}>
                  <dt className="text-cream/50">{h.days}</dt>
                  <dd className="tabular-nums">{h.hours}</dd>
                </div>
              ))}
            </dl>
            <h2 className="eyebrow mt-8 text-cream/45">Social</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line text-cream/80 hover:text-cream">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden py-10 sm:py-14">
          <a href="#home" aria-label="Back to top" className="block text-center">
            <Wordmark size="lg" className="text-cream/90 [&>span:first-child]:text-[clamp(2.4rem,9vw,8.5rem)] [&>span:last-child]:text-[clamp(2.8rem,10.5vw,10rem)]" />
          </a>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/10 py-7 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}{site.demo.enabled ? ' (concept)' : ''}. All rights reserved.</p>
          <p>
            {site.demo.enabled
              ? `Concept project by ${site.demo.author}. Evening Eats is a fictional restaurant; menu, details and reviews are illustrative. Photos via Unsplash.`
              : 'Photography via Unsplash.'}
          </p>
          <a href="#home" className="link-line self-start text-cream/60 hover:text-cream sm:self-auto">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setState('error')
      setMessage('Please enter a valid email address.')
      return
    }
    setState('busy')
    try {
      await subscribeNewsletter(email.trim())
      setState('done')
      setMessage(isDemoMode ? 'Thank you. This is a demo, so your address has not been sent anywhere yet.' : 'Thank you. You are on the list.')
      setEmail('')
    } catch (err) {
      setState('error')
      setMessage(err instanceof SubmitError ? err.message : 'Something went wrong. Please try again.')
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 max-w-md" aria-label="Newsletter sign-up">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex items-end gap-3 border-b border-cream/30 focus-within:border-brass-soft">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state === 'error') setState('idle')
          }}
          aria-invalid={state === 'error'}
          aria-describedby="newsletter-msg"
          className="min-h-12 w-full bg-transparent py-2 text-base text-cream placeholder:text-cream/40 focus:outline-none"
        />
        <button type="submit" disabled={state === 'busy'} className="link-line mb-3 shrink-0 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass-soft disabled:opacity-50">
          {state === 'busy' ? 'Joining…' : 'Subscribe →'}
        </button>
      </div>
      <p id="newsletter-msg" role="status" className={`mt-3 min-h-5 text-sm ${state === 'error' ? 'text-brass-soft' : 'text-cream/60'}`}>
        {state === 'done' || state === 'error' ? message : ''}
      </p>
    </form>
  )
}
