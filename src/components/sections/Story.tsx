import { story } from '../../data/content'
import { photos } from '../../data/images'
import { ImageReveal, Reveal } from '../ui/Reveal'
import { Parallax } from '../ui/Parallax'
import { SectionIntro } from '../ui/SectionIntro'
import { SmartImage } from '../ui/SmartImage'
import { SplitHeading } from '../ui/SplitHeading'

export function Story() {
  const [first, ...rest] = story.headline.split(' ')
  return (
    <section id="story" aria-labelledby="story-title" className="grain relative bg-forest py-24 sm:py-32 lg:py-40">
      <div className="container-x relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionIntro index="I" eyebrow={story.eyebrow} className="lg:col-span-7" tone="dark">
            <div className="mt-8">
              <SplitHeading
                id="story-title"
                lines={[first + ' ' + rest.slice(0, 2).join(' '), rest.slice(2).join(' ')]}
                italicLine={1}
                className="font-serif text-h1 font-light text-cream"
              />
            </div>
          </SectionIntro>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="font-serif text-[1.45rem] leading-snug text-cream/90 sm:text-[1.65rem]">{story.lead}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 sm:mt-20 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          {/* Main image with an inset detail frame */}
          <div className="relative lg:col-span-6">
            <ImageReveal>
              <Parallax className="aspect-[4/5]" amount={7}>
                <SmartImage photo={photos.storyRoom} sizes="(min-width: 1024px) 48vw, 100vw" className="h-full w-full" />
              </Parallax>
            </ImageReveal>
            <Reveal delay={0.3} className="absolute -bottom-10 right-4 w-[38%] max-w-[15rem] border-[6px] border-forest shadow-lift sm:-bottom-14 sm:right-8 lg:-right-14">
              <div className="aspect-[3/4]">
                <SmartImage photo={photos.storyCandle} sizes="240px" maxWidth={480} className="h-full w-full" />
              </div>
            </Reveal>
          </div>

          <div className="pt-10 lg:col-span-5 lg:col-start-8 lg:pt-36">
            <Reveal>
              <div className="space-y-6 text-[1.02rem] text-cream/80">
                {story.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <ImageReveal className="mt-12 sm:ml-[18%]" delay={0.1}>
              <div className="aspect-[5/4]">
                <SmartImage photo={photos.storyChef} sizes="(min-width: 1024px) 32vw, 80vw" className="h-full w-full" />
              </div>
            </ImageReveal>
            <p className="mt-3 text-right font-serif text-sm italic text-cream/50">The pass, a few minutes before service</p>
          </div>
        </div>

        <ul className="mt-20 grid gap-10 border-t border-cream/12 pt-10 sm:grid-cols-3 sm:gap-8 lg:mt-28">
          {story.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1}>
              <p className="font-serif text-xl italic text-brass-soft [font-variant-numeric:lining-nums]">0{i + 1}</p>
              <h3 className="mt-2 font-serif text-h3 text-cream">{p.title}</h3>
              <p className="mt-2 max-w-xs text-cream/65">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
