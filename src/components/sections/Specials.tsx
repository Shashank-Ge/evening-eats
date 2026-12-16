import { specials } from '../../data/content'
import { photos } from '../../data/images'
import { formatINR } from '../../data/menu'
import { DietMark } from '../ui/DietMark'
import { ImageReveal, Reveal } from '../ui/Reveal'
import { Parallax } from '../ui/Parallax'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

export function Specials() {
  return (
    <section id="specials" data-nav="experience" aria-labelledby="specials-title" className="grain relative overflow-hidden bg-wine py-24 text-cream sm:py-32 lg:py-40">
      {/* Oversized season word, set behind the content */}
      <p aria-hidden className="pointer-events-none absolute -right-4 top-10 select-none font-serif text-[22vw] italic leading-none text-cream/[0.06] lg:top-6">
        Winter
      </p>

      <div className="container-x relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionIntro index="05" eyebrow={`${specials.eyebrow} · ${specials.season}`} tone="wine">
              <SplitHeading
                id="specials-title"
                lines={['Cooked for the season,', 'gone when it ends.']}
                italicLine={1}
                className="mt-8 font-serif text-h2 font-normal [&_.italic]:text-cream"
              />
            </SectionIntro>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-cream/80">{specials.intro}</p>
            </Reveal>
            <ImageReveal className="mt-12 hidden lg:block">
              <Parallax className="aspect-[4/5]" amount={6}>
                <SmartImage photo={photos.specialsChef} sizes="38vw" className="h-full w-full" />
              </Parallax>
            </ImageReveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <ol>
            {specials.items.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 0.08} className="border-t border-cream/25 py-10 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-10">
                <article className="grid gap-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-8">
                  <div className="group aspect-[4/3] overflow-hidden">
                    <SmartImage
                      photo={s.image}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                      maxWidth={1200}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-[1.4s] ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/70">
                      <span className="font-serif text-base italic normal-case tracking-normal text-cream">No. {i + 1}</span>
                      {s.note}
                    </p>
                    <h3 className="mt-3 font-serif text-[1.75rem] leading-tight sm:text-[2rem]">{s.name}</h3>
                    <p className="mt-3 text-[0.95rem] text-cream/80">{s.description}</p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <DietMark diet={s.diet} showLabel className="[&_.diet-mark]:bg-cream" />
                      <span className="font-serif text-2xl tabular-nums">{formatINR(s.price)}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
            <Reveal>
              <a href="#reservations" className="btn btn-outline-light mt-4">
                <span>Book to try them</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
