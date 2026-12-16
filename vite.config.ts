import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/data/site'
import { photos } from './src/data/images'

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const isPlaceholder = (s: string) => /example\.com|0000|Demo Street/i.test(s)

/** Builds Schema.org Restaurant data from the same file the page uses. */
function restaurantJsonLd() {
  const url = site.url.replace(/\/$/, '')
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    description: site.description,
    url: `${url}/`,
    image: `${url}/og-image.jpg`,
    servesCuisine: ['Contemporary Indian', 'Modern European'],
    priceRange: '₹₹₹',
    currenciesAccepted: 'INR',
    acceptsReservations: 'True',
    hasMenu: `${url}/#menu`,
    openingHoursSpecification: site.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayNames[h.day], opens: h.open, closes: h.close })),
  }
  // Contact details are only published once they are real
  if (!isPlaceholder(site.contact.phoneDisplay)) data.telephone = site.contact.phoneDisplay
  if (!isPlaceholder(site.contact.email)) data.email = site.contact.email
  if (!site.contact.addressLines.some(isPlaceholder)) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: site.contact.addressLines.join(', '),
      addressLocality: site.contact.city,
      addressCountry: site.contact.country,
    }
  }
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Preload tag for the hero photo, pointing wherever photos are served from */
function heroPreload(remote: boolean) {
  const url = (w: number) =>
    remote ? `https://images.unsplash.com/${photos.hero.id}?auto=format&amp;fit=crop&amp;w=${w}&amp;q=70` : `./images/hero-${w}.webp`
  const set = [480, 800, 1200, 1800].map((w) => `${url(w)} ${w}w`).join(', ')
  return `<link rel="preload" as="image" href="${url(1200)}" imagesrcset="${set}" imagesizes="100vw" fetchpriority="high" />`
}

function siteMeta(remoteImages: boolean): Plugin {
  return {
    name: 'evening-eats-meta',
    transformIndexHtml(html) {
      const demo = site.demo.enabled
      const title = demo ? `${site.name} | Restaurant Website Concept` : `${site.name} | ${site.tagline}`
      const description = demo
        ? `A concept website for Evening Eats, a fictional contemporary restaurant. Portfolio project by ${site.demo.author}: design, menu, gallery and a working demo booking flow.`
        : site.description
      return (
        html
          .replaceAll('%SITE_TITLE%', title)
          .replaceAll('%SITE_DESCRIPTION%', description)
          .replaceAll('%SITE_URL%', site.url.replace(/\/$/, ''))
          // A fictional restaurant should not be listed as a real business
          .replace('%HERO_PRELOAD%', heroPreload(remoteImages))
          .replace('%SITE_ROBOTS%', demo ? 'noindex, follow' : 'index, follow')
          .replace(
            '<script type="application/ld+json">%SITE_JSONLD%</script>',
            demo ? '<!-- Restaurant structured data is switched off in demo mode (src/data/site.ts) -->' : `<script type="application/ld+json">${restaurantJsonLd()}</script>`,
          )
      )
    },
  }
}

export default defineConfig(({ mode }) => ({
  // Relative base so the build works from any folder or sub-path
  base: './',
  plugins: [react(), tailwindcss(), siteMeta(loadEnv(mode, process.cwd(), '').VITE_IMAGE_SOURCE === 'remote')],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
}))
