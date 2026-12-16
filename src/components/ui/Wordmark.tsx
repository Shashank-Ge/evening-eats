export function Wordmark({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-baseline gap-[0.35em] leading-none ${className}`}>
      <span className={`font-serif font-medium uppercase tracking-[0.24em] ${big ? 'text-4xl sm:text-5xl' : 'text-[1.35rem]'}`}>Evening</span>
      <span className={`font-serif italic text-brass-soft ${big ? 'text-5xl sm:text-6xl' : 'text-[1.6rem]'}`}>Eats</span>
    </span>
  )
}
