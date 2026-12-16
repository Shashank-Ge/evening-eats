import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { courseLabel, filterDishes, formatINR, menuFilters, type Dish, type MenuFilter } from '../../data/menu'
import { ease } from '../../lib/motion'
import { DietMark } from '../ui/DietMark'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

export function Menu() {
  const [filter, setFilter] = useState<MenuFilter>('starter')
  const items = useMemo(() => filterDishes(filter), [filter])
  const tabsRef = useRef<HTMLDivElement>(null)

  const choose = (id: MenuFilter, el: HTMLButtonElement) => {
    setFilter(id)
    el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = menuFilters.findIndex((f) => f.id === filter)
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + menuFilters.length) % menuFilters.length
    const btn = tabsRef.current?.querySelectorAll<HTMLButtonElement>('button')[next]
    if (btn) {
      btn.focus()
      choose(menuFilters[next].id, btn)
    }
  }

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionIntro index="03" eyebrow="The Menu" className="lg:col-span-7">
            <SplitHeading
              id="menu-title"
              lines={['An evening,', 'course by course.']}
              italicLine={1}
              className="mt-8 font-serif text-h1 font-normal text-forest [&_.italic]:text-brass"
            />
          </SectionIntro>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink/75">
              Built for sharing or for keeping to yourself. Tell us about allergies when you book and the kitchen will plan around them.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <div className="sticky top-[107px] z-20 -mx-5 mt-14 bg-paper/95 px-5 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:mt-20 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
          <div
            ref={tabsRef}
            role="toolbar"
            aria-label="Filter menu"
            onKeyDown={onKeyDown}
            className="no-scrollbar flex gap-1 overflow-x-auto border-b border-forest/15 sm:gap-2"
          >
            <LayoutGroup id="menu-tabs">
              {menuFilters.map((f) => {
                const on = f.id === filter
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={on}
                    tabIndex={on ? 0 : -1}
                    onClick={(e) => choose(f.id, e.currentTarget)}
                    className={`relative shrink-0 px-3 pb-4 pt-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 sm:px-4 ${
                      on ? 'text-forest' : 'text-stone hover:text-forest'
                    }`}
                  >
                    {f.label}
                    {on && <motion.span layoutId="menu-tab-line" className="absolute inset-x-3 -bottom-px h-0.5 bg-brass sm:inset-x-4" transition={{ duration: 0.5, ease }} />}
                  </button>
                )
              })}
            </LayoutGroup>
          </div>
        </div>

        <p className="mt-6 text-sm text-stone" aria-live="polite">
          {items.length} {items.length === 1 ? 'dish' : 'dishes'}
          {filter === 'veg' && ' · vegetarian and vegan starters and mains'}
          {filter === 'non-veg' && ' · meat and seafood starters and mains'}
        </p>

        <motion.ul layout className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((d) => (
              <DishCard key={d.id} dish={d} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-20 flex flex-col gap-6 border-t border-forest/15 pt-8 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <DietMark diet="veg" showLabel />
            <DietMark diet="vegan" showLabel />
            <DietMark diet="egg" showLabel />
            <DietMark diet="non-veg" showLabel />
          </div>
          <p>Prices in INR, exclusive of applicable taxes. Menu changes with the seasons.</p>
        </div>
      </div>
    </section>
  )
}

function DishCard({ dish }: { dish: Dish }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
      transition={{ duration: 0.6, ease }}
      className="group"
    >
      <article className="grid grid-cols-[7.5rem_1fr] gap-5 sm:block">
        <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
          <SmartImage
            photo={dish.image}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 120px"
            maxWidth={800}
            className="h-full w-full"
            imgClassName="transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.05]"
          />
          {dish.signature && (
            <span className="absolute left-0 top-0 bg-forest px-2.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream sm:px-3">
              Signature
            </span>
          )}
        </div>
        <div className="sm:mt-5">
          <div className="flex items-center gap-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-stone">
            <DietMark diet={dish.diet} />
            <span>{courseLabel[dish.course]}</span>
            {dish.course === 'beverage' && <span className="text-stone/70">· {dish.alcoholic ? 'Contains alcohol' : 'Alcohol free'}</span>}
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-[1.45rem] leading-tight text-forest sm:text-[1.6rem]">{dish.name}</h3>
            <span className="hidden shrink-0 font-serif text-xl tabular-nums text-brass sm:block">{formatINR(dish.price)}</span>
          </div>
          <p className="mt-2 text-[0.93rem] leading-relaxed text-ink/70">{dish.description}</p>
          <p className="mt-2 font-serif text-lg tabular-nums text-brass sm:hidden">{formatINR(dish.price)}</p>
        </div>
      </article>
    </motion.li>
  )
}
