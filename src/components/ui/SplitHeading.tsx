import { motion } from 'framer-motion'
import { ease } from '../../lib/motion'

interface Props {
  /** Each entry renders on its own line */
  lines: string[]
  className?: string
  /** Index of the line to set in italic */
  italicLine?: number
  as?: 'h1' | 'h2'
  /** Animate immediately (hero) rather than on scroll */
  immediate?: boolean
  delay?: number
  id?: string
}

/**
 * Heading whose words rise out of a mask one after another. Screen readers
 * get the plain sentence via aria-label.
 */
export function SplitHeading({ lines, className = '', italicLine, as = 'h2', immediate, delay = 0, id }: Props) {
  const Tag = as
  let index = 0
  const animate = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag id={id} className={className} aria-label={lines.join(' ')}>
      <motion.span className="block" initial="hidden" {...animate} aria-hidden="true">
        {lines.map((line, li) => (
          <span key={li} className={`block ${italicLine === li ? 'font-serif italic' : ''}`}>
            {line.split(' ').map((word, wi) => {
              const i = index++
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className={`inline-block ${italicLine === li ? 'accent-word pr-[0.06em]' : ''}`}
                    variants={{
                      hidden: { y: '105%' },
                      show: { y: '0%', transition: { duration: 1.05, ease, delay: delay + i * 0.07 } },
                    }}
                  >
                    {word}
                    {wi < line.split(' ').length - 1 ? ' ' : ''}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
