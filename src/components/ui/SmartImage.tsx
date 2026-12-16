import { useState, type CSSProperties } from 'react'
import type { Photo } from '../../data/images'
import { photoSrcSet, photoUrl, type ImageWidth } from '../../lib/image'

interface Props {
  photo: Photo
  /** The `sizes` attribute. Be accurate: it decides which width loads. */
  sizes: string
  className?: string
  imgClassName?: string
  priority?: boolean
  maxWidth?: ImageWidth
  alt?: string
  style?: CSSProperties
}

/**
 * Responsive, lazy-loaded photo that fades in once decoded. A tinted
 * backdrop holds the space so layouts never jump, and a failed load shows
 * a quiet fallback instead of a broken-image icon.
 */
export function SmartImage({ photo, sizes, className = '', imgClassName = '', priority, maxWidth = 1800, alt, style }: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-forest-soft ${className}`} style={style}>
      {!failed ? (
        <img
          src={photoUrl(photo, maxWidth >= 1200 ? 1200 : maxWidth)}
          srcSet={photoSrcSet(photo, maxWidth)}
          sizes={sizes}
          alt={alt ?? photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          // @ts-expect-error fetchpriority is valid HTML but missing from React 18 types
          fetchpriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
          style={{ objectPosition: photo.focus ?? '50% 50%' }}
        />
      ) : (
        <div role="img" aria-label={alt ?? photo.alt} className="flex h-full w-full items-center justify-center">
          <span className="font-serif text-2xl italic text-cream/30">Evening Eats</span>
        </div>
      )}
    </div>
  )
}
