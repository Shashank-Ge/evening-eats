# Evening Eats

**Live demo:** https://evening-eats-demo.netlify.app

> Concept project. Evening Eats is a fictional restaurant; the menu, prices, contact details and reviews are illustrative. Demo mode (`site.demo` in `src/data/site.ts`) shows a "concept website" bar with an explainer, marks the page `noindex` and switches off the Restaurant structured data. Set `demo.enabled: false` when using this for a real restaurant.

A one-page website for **Evening Eats**, a contemporary restaurant. Built with React 18, TypeScript, Tailwind CSS v4 and Framer Motion on Vite.

Sections: navigation, hero, our story, signature dishes, filterable menu, experience gallery (with lightbox), chef's specials, reservations, sample testimonials, contact and location, footer with newsletter.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run images:download   # once: saves the photos to public/images (not committed to git)
npm run dev        # local dev server at http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve the built site at http://localhost:4173
```

## Deploy

`npm run build` produces a fully static site in `dist/`. It uses relative paths, so it works from any host or sub-folder.

| Host | How |
| --- | --- |
| Netlify | Drag the `dist` folder onto app.netlify.com/drop, or connect the repo (settings are in `netlify.toml`). The live demo was built with `VITE_IMAGE_SOURCE=remote`, so photos load from Unsplash's CDN and the upload stays under 1 MB. |
| Vercel | Import the repo, or run `npx vercel --prod` (settings are in `vercel.json`). |
| Cloudflare Pages | Build command `npm run build`, output directory `dist`. |
| GitHub Pages / any static host | Upload the contents of `dist/`. |

After deploying, set the real domain in `src/data/site.ts` (`url`) and rebuild, so canonical, Open Graph and structured-data links are correct.

## Where to edit things

Everything a restaurant owner would change lives in `src/data/`:

| File | What's in it |
| --- | --- |
| `site.ts` | Name, address, phone, email, opening hours, booking rules, social links, domain. **Items marked `PLACEHOLDER` must be replaced before launch.** |
| `menu.ts` | Every dish: name, description, price (INR), course, dietary mark, photo, signature flag. |
| `content.ts` | Hero, story, chef's specials, gallery captions and the sample testimonials. |
| `images.ts` | The photo list (Unsplash ids, alt text, crop focus). |

Opening hours drive the live "Open now" indicator, the hours tables and the time slots offered in the booking form, so you only set them once. Times are in the restaurant's timezone (`Asia/Kolkata`).

## Photos

All photos are from Unsplash, chosen from results filtered to the free Unsplash License (no Unsplash+ images). The license allows commercial use without attribution. They are saved as responsive WebP files in `public/images/<key>-<width>.webp` at 480, 800, 1200 and 1800 px.

- To re-download them: `npm run images:download` (skips files that already exist).
- To serve them from Unsplash's CDN instead of locally: set `VITE_IMAGE_SOURCE=remote`.
- To use the restaurant's own photography: replace the files in `public/images/` with your own, keeping the same names and widths, and update the alt text in `src/data/images.ts`.

## Configuration (environment variables)

Copy `.env.example` to `.env`. All are optional.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_IMAGE_SOURCE` | `local` | `local` WebP files or `remote` Unsplash CDN. |
| `VITE_API_BASE_URL` | empty | Backend for the forms. Empty means **demo mode**. |
| `VITE_MAP_EMBED_URL` | empty | Google Maps embed URL. Empty shows a drawn map placeholder. |

### Reservations and newsletter backend

With no backend configured the forms run in demo mode. They validate fully and show a success state, but they say clearly that nothing was sent and no table was reserved. Submissions are kept only in the visitor's own browser (localStorage).

To go live, set `VITE_API_BASE_URL` and implement two endpoints (see `src/services/api.ts`):

```
POST {base}/reservations
  { name, email, phone, date: "YYYY-MM-DD", time: "HH:MM", guests, requests }
POST {base}/newsletter
  { email }

2xx -> { reference?: string, message?: string }
4xx/5xx -> { message: string }   (shown to the guest)
```

A serverless function (Netlify/Vercel), a Google Apps Script web app writing to a Sheet, or a booking provider's API all fit this shape. In live mode the success message says the table is confirmed only once the restaurant replies.

### Google Maps

In Google Maps, search the restaurant, choose **Share > Embed a map**, copy the `src` URL from the iframe code and set it as `VITE_MAP_EMBED_URL`. No API key is needed. The "Get directions" button uses the address in `site.ts`.

## Before launch checklist

1. Replace every `PLACEHOLDER` in `src/data/site.ts` (address, phone, emails, social links, domain).
2. Replace the sample testimonials in `src/data/content.ts` with real reviews (with permission), or remove the section from `src/App.tsx`.
3. Check menu items, prices and dietary marks in `src/data/menu.ts`.
4. Connect a reservations backend, or keep the demo notice and take bookings by phone.
5. Add `VITE_MAP_EMBED_URL`.
6. Rebuild and redeploy. Structured data automatically adds address, phone and email once they are no longer placeholders.

## Project structure

```
src/
  App.tsx                 page composition
  main.tsx                entry, root error boundary
  data/                   all editable content
  components/
    layout/               Header (nav + mobile menu), Footer, ErrorBoundary
    sections/             Hero, Story, Signatures, Menu, Experience, Specials,
                          Reservations, Testimonials, Contact
    ui/                   SmartImage, Reveal, Parallax, SplitHeading, DietMark, ...
  hooks/                  active section, live open status
  lib/                    hours logic, validation, image URLs, motion easing
  services/api.ts         reservation and newsletter submission (demo or live)
  styles/index.css        design tokens and component styles
public/                   images, favicon, OG image, manifest
scripts/download-images.mjs
```

## Design system

Colours (`src/styles/index.css`, `@theme`): near-black Evergreen `#0F1814` (with `#080D0B` and `#18231E` tints), Bone `#F2ECDF` for the light sections, Champagne Gold `#C9A96A` (with a metallic gradient on accent words and the primary button), Oxblood `#2C0F16` for the Chef's Specials band, Ivory `#EEE6D6` for text on dark.

Type: Cormorant Garamond for headings and italic highlights, Manrope for body text. Both are self-hosted through Fontsource, so no requests go to Google Fonts.

A short opening curtain (monogram drawn in gold) plays once per browser session and can be skipped with a click or key. All motion respects the visitor's reduced-motion setting.
