import type { Photo } from '../data/images'

/** Widths generated for every photo. Keep in sync with scripts/download-images.mjs */
export const IMAGE_WIDTHS = [480, 800, 1200, 1800] as const
export type ImageWidth = (typeof IMAGE_WIDTHS)[number]

// Local WebP files ship with the project; 'remote' serves the same photos from Unsplash's CDN
const source = import.meta.env.VITE_IMAGE_SOURCE === 'remote' ? 'remote' : 'local'

export function photoUrl(p: Photo, width: ImageWidth): string {
  if (source === 'local') return `${import.meta.env.BASE_URL}images/${p.key}-${width}.webp`
  return `https://images.unsplash.com/${p.id}?auto=format&fit=crop&w=${width}&q=70`
}

export function photoSrcSet(p: Photo, max: ImageWidth = 1800): string {
  return IMAGE_WIDTHS.filter((w) => w <= max)
    .map((w) => `${photoUrl(p, w)} ${w}w`)
    .join(', ')
}
