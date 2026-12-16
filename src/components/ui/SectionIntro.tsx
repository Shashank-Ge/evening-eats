import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  index: string
  eyebrow: string
  children: ReactNode
  tone?: 'light' | 'dark' | 'wine'
  className?: string
}

/** Numbered eyebrow line used to open each section, e.g. "02 — Menu" */
export function SectionIntro({ index, eyebrow, children, tone = 'light', className = '' }: Props) {
  const accent = tone === 'dark' ? 'text-brass-soft' : tone === 'wine' ? 'text-cream' : 'text-brass'
  return (
    <Reveal className={className}>
      <p className={`eyebrow flex items-center gap-4 ${accent}`}>
        <span className="font-serif text-xl font-medium italic tracking-normal normal-case [font-variant-numeric:lining-nums]">{index}</span>
        <span aria-hidden className="h-px w-10 bg-current opacity-60" />
        {eyebrow}
      </p>
      {children}
    </Reveal>
  )
}
