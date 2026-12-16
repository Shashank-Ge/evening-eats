import { site } from '../../data/site'
import { useOpenStatus } from '../../hooks/useOpenStatus'
import { formatRange, hoursFor, restaurantNow } from '../../lib/hours'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'
import { SplitHeading } from '../ui/SplitHeading'

// In demo mode the address is fictional, so directions open the neighbourhood instead
const directionsTarget = site.demo.enabled
  ? `${site.contact.addressLines[site.contact.addressLines.length - 1]}, ${site.contact.city}`
  : [...site.contact.addressLines, site.contact.city].join(', ')
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(directionsTarget)}`
const mapEmbed = import.meta.env.VITE_MAP_EMBED_URL

const week = [1, 2, 3, 4, 5, 6, 0]

export function Contact() {
  const status = useOpenStatus()
  const today = restaurantNow().day

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative bg-forest py-24 sm:py-32 lg:py-40">
      <div className="container-x relative z-10">
        <SectionIntro index="VIII" eyebrow="Find Us" tone="dark">
          <SplitHeading
            id="contact-title"
            lines={['Come in from', 'the evening.']}
            italicLine={1}
            className="mt-8 font-serif text-h1 font-light text-cream"
          />
        </SectionIntro>

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal>
              <h3 className="eyebrow text-brass-soft">Address</h3>
              <address className="mt-4 font-serif text-2xl not-italic leading-snug text-cream">
                {site.contact.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
                <span className="block">{site.contact.city}</span>
              </address>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light mt-6">
                <span>Get directions ↗</span>
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="eyebrow text-brass-soft">Contact</h3>
              <ul className="mt-4 space-y-2 text-lg text-cream">
                <li><a href={site.contact.phoneHref} className="link-line">{site.contact.phoneDisplay}</a></li>
                <li><a href={`mailto:${site.contact.email}`} className="link-line break-all">{site.contact.email}</a></li>
              </ul>
              <h3 className="eyebrow mt-10 text-brass-soft">Follow</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-cream">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line">{s.label} ↗</a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12} className="sm:col-span-2 lg:col-span-1">
              <h3 className="eyebrow flex items-center gap-3 text-brass-soft">
                Opening hours
                <span className={`inline-flex items-center gap-1.5 normal-case tracking-normal ${status.open ? 'text-open' : 'text-cream/50'}`}>
                  <span className={`size-1.5 rounded-full ${status.open ? 'bg-open' : 'bg-brass'}`} />
                  <span className="text-xs font-medium">{status.label}</span>
                </span>
              </h3>
              <dl className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
                {week.map((d) => {
                  const h = hoursFor(d)
                  const isToday = d === today
                  return (
                    <div key={d} className={`flex justify-between py-2.5 text-[0.95rem] ${isToday ? 'font-semibold text-cream' : 'text-cream/65'}`}>
                      <dt>
                        {h.label}
                        {isToday && <span className="ml-2 font-serif text-sm font-light italic text-brass-soft">today</span>}
                      </dt>
                      <dd className="tabular-nums">{formatRange(h)}</dd>
                    </div>
                  )
                })}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-forest lg:aspect-auto lg:h-full lg:min-h-[34rem]">
              {mapEmbed ? (
                <iframe
                  title={`Map showing ${site.name}`}
                  src={mapEmbed}
                  className="absolute inset-0 h-full w-full grayscale-[0.4] sepia-[0.2]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <MapPlaceholder />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Shown until VITE_MAP_EMBED_URL is set: a drawn street plan, clearly not a real map. */
function MapPlaceholder() {
  return (
    <div className="grain absolute inset-0 text-cream">
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="600" fill="#0f1814" />
        <g stroke="#f3efe6" strokeOpacity="0.09" strokeWidth="1">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 55} y1="0" x2={i * 55 - 120} y2="600" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 56} x2="800" y2={i * 56 + 40} />
          ))}
        </g>
        <path d="M-20 420 C 180 380, 300 460, 470 330 S 720 200, 820 240" fill="none" stroke="#5a1f2b" strokeOpacity="0.55" strokeWidth="26" />
        <path d="M120 -20 L 360 640" stroke="#f3efe6" strokeOpacity="0.16" strokeWidth="10" />
        <path d="M-20 160 L 820 250" stroke="#f3efe6" strokeOpacity="0.16" strokeWidth="7" />
        <circle cx="402" cy="292" r="46" fill="#cdae6e" fillOpacity="0.18" />
        <circle cx="402" cy="292" r="9" fill="#cdae6e" />
      </svg>
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10">
        <p className="font-serif text-3xl italic">{site.name}</p>
        <p className="mt-2 max-w-sm text-sm text-cream/70">
          {site.demo.enabled
            ? 'Map preview for this concept site. A live restaurant site would show an interactive Google Map here.'
            : "Map preview. The live map appears here once the restaurant's address is added to the site settings."}
        </p>
      </div>
    </div>
  )
}
