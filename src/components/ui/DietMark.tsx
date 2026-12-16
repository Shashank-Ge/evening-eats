import { dietLabel, type Diet } from '../../data/menu'

/** Square-and-dot mark used on Indian menus: green for veg, red for non-veg. */
export function DietMark({ diet, showLabel = false, className = '' }: { diet: Diet; showLabel?: boolean; className?: string }) {
  const isNonVeg = diet === 'non-veg'
  const color = isNonVeg ? 'text-nonveg border-nonveg' : diet === 'egg' ? 'text-brass border-brass' : 'text-veg border-veg'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`diet-mark ${color}`} role="img" aria-label={dietLabel[diet]} title={dietLabel[diet]} />
      {showLabel && <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] opacity-75">{dietLabel[diet]}</span>}
    </span>
  )
}
