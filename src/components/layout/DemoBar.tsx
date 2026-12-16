import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import { ease } from '../../lib/motion'

/**
 * Slim strip that makes it obvious this is a concept site, not a real
 * restaurant. Rendered inside the fixed header, so it stays visible.
 * Turn off with site.demo.enabled = false.
 */
export function DemoBar() {
  const [open, setOpen] = useState(false)
  if (!site.demo.enabled) return null

  return (
    <>
      <div className="border-b border-brass-soft/15 bg-forest-deep text-cream/70">
        <div className="container-x flex min-h-8 items-center justify-between gap-4 py-1 text-[0.7rem] sm:text-[0.74rem]">
          <p className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 border border-brass-soft/50 px-1.5 py-px text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-brass-soft">Concept</span>
            <span className="truncate tracking-[0.02em]">
              <span className="sm:hidden">Fictional restaurant · portfolio</span>
              <span className="hidden sm:inline">
                Evening Eats is a fictional restaurant. A portfolio concept, designed and built by {site.demo.author}.
              </span>
            </span>
          </p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="link-line shrink-0 py-1 text-brass-soft"
            aria-haspopup="dialog"
          >
            About this concept
          </button>
        </div>
      </div>
      <DemoDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}

const facts: [string, string][] = [
  ['What it is', 'A complete restaurant website concept, built to show the kind of site I can make for a real business.'],
  ['What is made up', 'The restaurant, its menu and prices, address, phone, email and the reviews. None of it refers to a real business.'],
  ['What works', 'Everything you can click: menu filters, the photo gallery, the booking form with live validation and time slots that follow opening hours, the newsletter form and mobile navigation.'],
  ['Bookings', 'The reservation and newsletter forms run in demo mode. Nothing is sent anywhere and no table is booked.'],
  ['Built with', 'React, TypeScript, Tailwind CSS and Framer Motion on Vite. Responsive from phone to wide desktop, accessible and reduced-motion aware.'],
  ['Photography', 'Free-licensed photos from Unsplash, used to stand in for a restaurant’s own photography.'],
]

function DemoDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    back.current = document.activeElement as HTMLElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      back.current?.focus()
    }
  }, [open, onClose])

  const author = site.demo.authorUrl ? (
    <a href={site.demo.authorUrl} target="_blank" rel="noopener noreferrer" className="link-line text-brass-soft">
      {site.demo.author}
    </a>
  ) : (
    <span className="text-brass-soft">{site.demo.author}</span>
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-forest-deep/80 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto bg-forest p-7 text-cream shadow-lift sm:p-10"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className="flex items-start justify-between gap-6">
              <p className="eyebrow text-brass-soft">Portfolio concept</p>
              <button ref={closeRef} type="button" onClick={onClose} className="-mr-2 -mt-2 flex size-11 items-center justify-center text-cream/70 hover:text-cream" aria-label="Close">
                <span aria-hidden className="relative block size-4">
                  <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
                </span>
              </button>
            </div>
            <h2 id="demo-title" className="mt-3 font-serif text-h3">
              Evening Eats is <span className="accent-word italic">not a real restaurant.</span>
            </h2>
            <p className="mt-4 text-cream/75">This site is a concept designed and built by {author}.</p>
            <dl className="mt-8 divide-y divide-cream/10 border-y border-cream/10">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/50 sm:pt-1">{k}</dt>
                  <dd className="text-[0.95rem] text-cream/85">{v}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={onClose} className="btn btn-primary mt-8 w-full sm:w-auto">
              <span>Explore the site</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
