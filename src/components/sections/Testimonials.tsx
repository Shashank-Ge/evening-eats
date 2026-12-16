import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { testimonials } from '../../data/content'
import { ease } from '../../lib/motion'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'

export function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = testimonials.length
  const t = testimonials[i]

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setI((x) => (x + 1) % n), 7000)
    return () => window.clearTimeout(id)
  }, [i, paused, n])

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      id="testimonials" data-nav="reservations" className="on-bone relative bg-paper py-24 sm:py-32 lg:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro index="VII" eyebrow="Kind Words">
            <h2 id="testimonials-title" className="mt-6 font-serif text-h3 text-forest">
              What an evening here <span className="accent-word italic">feels like.</span>
            </h2>
          </SectionIntro>
          <Reveal>
            <p className="inline-flex items-center gap-2 border border-forest/20 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-stone">
              Sample reviews · for demonstration only
            </p>
          </Reveal>
        </div>

        <div className="relative mt-10 grid gap-4 lg:mt-20 lg:gap-10 lg:grid-cols-12">
          <span aria-hidden className="pointer-events-none -mb-6 block h-14 font-serif text-[7rem] leading-[0.9] text-brass/25 lg:col-span-1 lg:mb-0 lg:h-auto lg:text-[12rem] lg:leading-[0.6]">
            “
          </span>
          <div className="min-h-[17rem] sm:min-h-[14rem] lg:min-h-[12rem] lg:col-span-10 lg:col-start-2" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease }}
              >
                <blockquote className="font-serif text-[1.85rem] leading-[1.2] text-forest sm:text-[2.4rem] lg:text-[3.1rem]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone">
                  <span className="font-semibold uppercase tracking-[0.18em] text-forest">{t.name}</span>
                  <span aria-hidden className="h-px w-6 bg-stone/50" />
                  <span className="font-serif text-base italic">{t.context}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-forest/15 pt-6 lg:ml-[8.33%]">
          <div className="flex gap-2" role="group" aria-label="Choose review">
            {testimonials.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show review ${k + 1} of ${n}`}
                aria-current={k === i}
                className="group flex h-11 items-center"
              >
                <span className={`block h-px transition-all duration-500 ease-editorial ${k === i ? 'w-12 bg-brass' : 'w-6 bg-forest/30 group-hover:bg-forest/60'}`} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-4 font-serif text-sm italic tabular-nums text-stone">
              {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review" className="flex size-11 items-center justify-center border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream">
              ←
            </button>
            <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next review" className="flex size-11 items-center justify-center border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
