import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { hero } from '../../data/content'
import { photos } from '../../data/images'
import { useOpenStatus } from '../../hooks/useOpenStatus'
import { groupedHours } from '../../lib/hours'
import { ease } from '../../lib/motion'
import { introDelay } from '../layout/Intro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])
  const status = useOpenStatus()
  const hours = groupedHours()

  return (
    <section id="home" ref={ref} className="grain relative flex items-end overflow-hidden bg-forest-deep text-cream" style={{ minHeight: 'max(100svh, 640px)' }}>
      <motion.div className="absolute inset-0 lg:left-[22%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.8, ease, delay: introDelay * 0.6 }}
        >
          <SmartImage photo={photos.hero} sizes="100vw" priority className="h-full w-full" />
        </motion.div>
      </motion.div>

      {/* Tonal overlays keep type legible without flattening the photo */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/25 to-transparent" />
      {/* Hairline gold frame, as on a printed menu card */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-3 bottom-3 top-[7.4rem] z-[5] border border-brass-soft/25 sm:inset-x-5 sm:bottom-5"
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: introDelay + 0.6 }}
      />

      <motion.div style={{ opacity: fade }} className="container-x relative z-10 pb-10 pt-40 sm:pb-14 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              className="eyebrow mb-6 flex items-center gap-4 text-cream/80 sm:mb-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: introDelay + 0.3 }}
            >
              <span aria-hidden className="h-px w-10 bg-brass-soft" />
              {hero.eyebrow}
            </motion.p>

            <SplitHeading
              as="h1"
              immediate
              delay={introDelay + 0.45}
              lines={hero.headline}
              italicLine={1}
              className="font-serif text-display font-light tracking-[-0.015em] text-cream"
            />

            <motion.p
              className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-cream/80 sm:mt-9 sm:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: introDelay + 1.1 }}
            >
              {hero.body}
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: introDelay + 1.25 }}
            >
              <a href="#reservations" className="btn btn-primary">
                <span>Reserve Your Table</span>
              </a>
              <a href="#menu" className="btn btn-outline-light">
                <span>Explore Menu</span>
              </a>
            </motion.div>
          </div>

          <motion.aside
            aria-label="Opening hours"
            className="hidden border-l border-cream/20 pl-8 lg:col-span-3 lg:col-start-10 lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: introDelay + 1.5 }}
          >
            <p className="mb-4 inline-flex items-center gap-2.5 text-sm text-cream">
              <span className="relative flex size-2">
                {status.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-open opacity-60" />}
                <span className={`relative inline-flex size-2 rounded-full ${status.open ? 'bg-open' : 'bg-brass-soft'}`} />
              </span>
              {status.label}
            </p>
            <dl className="space-y-1.5 text-sm text-cream/65">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6">
                  <dt>{h.days}</dt>
                  <dd className="tabular-nums">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-cream/15 pt-5 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55 lg:mt-14">
          <p className="inline-flex items-center gap-2 normal-case tracking-normal lg:hidden">
            <span className={`size-1.5 rounded-full ${status.open ? 'bg-open' : 'bg-brass-soft'}`} />
            <span className="text-sm">{status.label}</span>
          </p>
          <p className="hidden lg:block">Forty covers · One seating a night · The chef’s counter</p>
          <a href="#story" className="group inline-flex items-center gap-3 text-cream/70 hover:text-cream" aria-label="Scroll to our story">
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-cream/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-cream motion-reduce:animate-none" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
