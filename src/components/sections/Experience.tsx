import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery, type GalleryItem } from '../../data/content'
import { ease } from '../../lib/motion'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

const spanClass: Record<GalleryItem['span'], string> = {
  large: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  wide: 'col-span-2',
  square: '',
}

const sizesFor: Record<GalleryItem['span'], string> = {
  large: '(min-width: 1024px) 48vw, 100vw',
  tall: '(min-width: 1024px) 24vw, 50vw',
  wide: '(min-width: 1024px) 48vw, 100vw',
  square: '(min-width: 1024px) 24vw, 50vw',
}

export function Experience() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="experience" aria-labelledby="experience-title" className="grain relative bg-forest py-24 sm:py-32 lg:py-40">
      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionIntro index="IV" eyebrow="The Experience" className="lg:col-span-7" tone="dark">
            <SplitHeading
              id="experience-title"
              lines={['Low light,', 'long tables, no rush.']}
              italicLine={1}
              className="mt-8 font-serif text-h1 font-light text-cream"
            />
          </SectionIntro>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-cream/65">
              A dining room of warm timber and candlelight, an open kitchen you can watch from the counter, and a lounge for the drink before or the one after.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-flow-row-dense auto-rows-[11rem] grid-cols-2 gap-2.5 sm:mt-20 sm:auto-rows-[15rem] sm:gap-4 lg:auto-rows-[17rem] lg:grid-cols-4 xl:auto-rows-[19rem]">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.image.key} delay={(i % 4) * 0.08} y={36} className={spanClass[g.span]}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block h-full w-full overflow-hidden text-left"
                aria-label={`View larger: ${g.caption}`}
              >
                <SmartImage
                  photo={g.image}
                  sizes={sizesFor[g.span]}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/0 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-cream sm:p-6">
                  <span className="translate-y-1 font-serif text-lg italic leading-tight transition-transform duration-700 ease-editorial group-hover:translate-y-0 sm:text-2xl">
                    {g.caption}
                  </span>
                  <span aria-hidden className="hidden text-[0.65rem] uppercase tracking-[0.2em] opacity-0 transition-opacity duration-500 group-hover:opacity-80 sm:block">
                    View
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  )
}

function Lightbox({ index, onClose, onChange }: { index: number | null; onClose: () => void; onChange: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const n = gallery.length
  const go = useCallback((d: number) => index !== null && onChange((index + d + n) % n), [index, n, onChange])

  useEffect(() => {
    if (index === null) return
    returnFocus.current ??= document.activeElement as HTMLElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [index, go, onClose])

  useEffect(() => {
    if (index === null && returnFocus.current) {
      returnFocus.current.focus()
      returnFocus.current = null
    }
  }, [index])

  const item = index !== null ? gallery[index] : null

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
          className="fixed inset-0 z-[70] flex flex-col bg-forest-deep text-cream"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-serif text-sm italic text-cream/60 tabular-nums">
              {index! + 1} / {n}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} className="flex min-h-11 items-center gap-3 text-[0.7rem] uppercase tracking-[0.22em] text-cream/80 hover:text-cream">
              Close
              <span aria-hidden className="relative block size-4">
                <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
              </span>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={item.image.key}
                className="flex max-h-full w-full max-w-6xl flex-col"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <SmartImage photo={item.image} sizes="90vw" className="aspect-[3/2] max-h-[72vh] w-full" imgClassName="!object-contain bg-forest-deep" />
                <figcaption className="mt-4 text-center font-serif text-xl italic">{item.caption}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-1 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center text-3xl text-cream/70 hover:text-cream sm:left-4 sm:flex">
              ‹
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-1 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center text-3xl text-cream/70 hover:text-cream sm:right-4 sm:flex">
              ›
            </button>
          </div>
          <div className="flex justify-center gap-10 pb-6 pt-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} className="min-h-11 px-4 text-[0.7rem] uppercase tracking-[0.22em]">Previous</button>
            <button type="button" onClick={() => go(1)} className="min-h-11 px-4 text-[0.7rem] uppercase tracking-[0.22em]">Next</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
