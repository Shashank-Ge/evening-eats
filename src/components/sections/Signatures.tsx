import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { courseLabel, formatINR, signatureDishes } from '../../data/menu'
import { ease } from '../../lib/motion'
import { DietMark } from '../ui/DietMark'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

export function Signatures() {
  const [active, setActive] = useState(0)
  const dish = signatureDishes[active]

  return (
    <section id="signatures" data-nav="menu" aria-labelledby="signatures-title" className="grain relative overflow-hidden border-t border-brass-soft/10 bg-forest-deep py-24 text-cream sm:py-32 lg:py-40">
      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionIntro index="II" eyebrow="Signature Dishes" tone="dark" className="lg:col-span-7">
            <SplitHeading
              id="signatures-title"
              lines={['The plates', 'we are known for.']}
              italicLine={1}
              className="mt-8 font-serif text-h1 font-light"
            />
          </SectionIntro>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-cream/70">
              Five dishes the kitchen is proudest of. Order one, or let the kitchen send all five to the table to share.
            </p>
          </Reveal>
        </div>

        {/* Desktop: interactive list with a single large image */}
        <div className="mt-20 hidden gap-12 lg:grid lg:grid-cols-12">
          <ol className="lg:col-span-6" role="list">
            {signatureDishes.map((d, i) => {
              const on = i === active
              return (
                <li key={d.id} className="border-t border-cream/15 last:border-b">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 text-left"
                  >
                    <span className={`font-serif text-lg italic transition-colors duration-500 ${on ? 'text-brass-soft' : 'text-cream/35'}`}>0{i + 1}</span>
                    <span>
                      <span className={`block font-serif text-[2.1rem] leading-tight transition-all duration-500 ease-editorial ${on ? 'translate-x-2 text-cream' : 'text-cream/55 group-hover:text-cream/80'}`}>
                        {d.name}
                      </span>
                      <motion.span
                        initial={false}
                        animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.55, ease }}
                        className="block overflow-hidden"
                      >
                        <span className="block max-w-md pt-3 pl-2 text-[0.95rem] text-cream/70">{d.description}</span>
                      </motion.span>
                    </span>
                    <span className="flex items-center gap-3 font-serif text-xl tabular-nums text-cream/80">
                      <DietMark diet={d.diet} className="[&_.diet-mark]:bg-cream" />
                      {formatINR(d.price)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="sticky top-36">
              <div className="relative aspect-[4/5] overflow-hidden shadow-lift">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={dish.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                  >
                    <SmartImage photo={dish.image} sizes="40vw" className="h-full w-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-5 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
                <span>{courseLabel[dish.course]}</span>
                <DietMark diet={dish.diet} showLabel className="[&_.diet-mark]:bg-cream" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile and tablet: swipeable cards */}
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:gap-6 sm:px-8 lg:hidden" role="list" aria-label="Signature dishes">
          {signatureDishes.map((d, i) => (
            <article key={d.id} role="listitem" className="w-[82%] shrink-0 snap-start sm:w-[46%]">
              <div className="aspect-[4/5]">
                <SmartImage photo={d.image} sizes="(min-width: 640px) 46vw, 82vw" maxWidth={1200} className="h-full w-full" />
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-cream/55">
                <span>0{i + 1} · {courseLabel[d.course]}</span>
                <DietMark diet={d.diet} className="[&_.diet-mark]:bg-cream" />
              </div>
              <h3 className="mt-2 font-serif text-[1.8rem] leading-tight">{d.name}</h3>
              <p className="mt-2 text-[0.95rem] text-cream/70">{d.description}</p>
              <p className="mt-3 font-serif text-xl tabular-nums text-brass-soft">{formatINR(d.price)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
