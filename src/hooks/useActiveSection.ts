import { useEffect, useState } from 'react'

/**
 * Returns the nav id for whatever section sits in the middle band of the
 * viewport. Sections that aren't in the nav can point at a nav item with
 * data-nav="<id>" (e.g. Signature Dishes highlights "Menu").
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const els = [
      ...(ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]),
      ...Array.from(document.querySelectorAll<HTMLElement>('[data-nav]')),
    ]
    if (!els.length) return
    const navIdOf = (el: Element) => (el as HTMLElement).dataset.nav ?? el.id
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(navIdOf(hit.target))
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return active
}
