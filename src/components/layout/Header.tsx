import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { nav, site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useOpenStatus } from '../../hooks/useOpenStatus'
import { ease } from '../../lib/motion'
import { Wordmark } from '../ui/Wordmark'
import { DemoBar } from './DemoBar'

const ids = nav.map((n) => n.id)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-cream focus:px-4 focus:py-2 focus:text-forest">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-cream transition-[background-color,box-shadow] duration-500 ease-editorial ${
          scrolled ? 'bg-forest-deep/92 shadow-[0_1px_0_rgb(201_169_106/0.18)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <DemoBar />
        <div className={`container-x flex items-center justify-between gap-6 transition-[padding] duration-500 ease-editorial ${scrolled ? 'py-3' : 'py-5 lg:py-7'}`}>
          <a href="#home" className="shrink-0" aria-label={`${site.name}, back to top`}>
            <Wordmark />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`relative block px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                      active === item.id ? 'text-cream' : 'text-cream/65 hover:text-cream'
                    }`}
                  >
                    {item.label}
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-brass-soft"
                        transition={{ duration: 0.5, ease }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#reservations" className="btn btn-primary hidden min-h-11 px-6 sm:inline-flex">
              <span>Book a Table</span>
            </a>
            <button
              type="button"
              className="relative -mr-2 flex size-12 items-center justify-center lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 block h-px w-7 bg-current transition-all duration-500 ease-editorial ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 block h-px bg-current transition-all duration-500 ease-editorial ${open ? 'top-1.5 w-7 -rotate-45' : 'top-3 w-5'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} />
    </>
  )
}

function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string }) {
  const status = useOpenStatus()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a, button')
        const first = f[0], lastEl = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus() }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const h = () => mq.matches && onClose()
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-deep px-6 pb-8 pt-36 text-cream sm:px-10 lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.7, ease }}
        >
          <nav aria-label="Mobile" className="relative z-10">
            <ul className="space-y-1">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={active === item.id ? 'location' : undefined}
                    className="group flex items-baseline gap-4 py-1.5"
                  >
                    <span className="w-7 font-serif text-base italic text-cream/40 [font-variant-numeric:lining-nums]">0{i + 1}</span>
                    <span className={`font-serif text-[2.6rem] leading-tight sm:text-5xl ${active === item.id ? 'italic text-brass-soft' : ''}`}>{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="relative z-10 mt-auto space-y-6 pt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <a href="#reservations" onClick={onClose} className="btn btn-primary w-full">
              <span>Book a Table</span>
            </a>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-cream/70">
              <span className="inline-flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${status.open ? 'bg-open' : 'bg-brass-soft'}`} />
                {status.label}
              </span>
              <a href={site.contact.phoneHref} className="link-line">{site.contact.phoneDisplay}</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
