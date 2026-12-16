import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ease } from '../../lib/motion'

const KEY = 'ee-intro-seen'

/** Whether the opening curtain plays on this visit (once per browser session, never with reduced motion). */
const willShow = (() => {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return true
  }
})()

const DURATION = 2.1

/** Seconds the hero should wait so its entrance plays after the curtain lifts. */
export const introDelay = willShow ? DURATION - 0.35 : 0

/**
 * A short opening curtain: the monogram is drawn in gold, then the page is
 * revealed. Plays once per session and can be skipped with a click or a key.
 */
export function Intro() {
  const [show, setShow] = useState(willShow)

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* private mode: plays again next time, which is fine */
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const done = () => setShow(false)
    const t = window.setTimeout(done, DURATION * 1000)
    window.addEventListener('keydown', done, { once: true })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', done)
      document.body.style.overflow = prev
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-forest-deep text-cream"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="flex flex-col items-center">
            <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="size-24 sm:size-28" fill="none">
              <motion.circle
                cx="60"
                cy="60"
                r="56"
                stroke="url(#ee-gold)"
                strokeWidth="0.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, ease }}
              />
              <defs>
                <linearGradient id="ee-gold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#b08c50" />
                  <stop offset="0.45" stopColor="#ead5a5" />
                  <stop offset="1" stopColor="#b08c50" />
                </linearGradient>
              </defs>
            </svg>
            <motion.span
              className="accent-word absolute font-serif text-5xl font-light italic sm:text-6xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.35 }}
            >
              Ee
            </motion.span>
            </div>
            <motion.p
              className="mt-8 text-[0.66rem] font-semibold uppercase tracking-[0.5em] text-cream/60"
              initial={{ opacity: 0, letterSpacing: '0.8em' }}
              animate={{ opacity: 1, letterSpacing: '0.5em' }}
              transition={{ duration: 1.2, ease, delay: 0.6 }}
            >
              Evening Eats
            </motion.p>
            <motion.p
              className="mt-3 font-serif text-sm italic text-brass-soft/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              By reservation only
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
