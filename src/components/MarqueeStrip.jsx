import { Snowflake } from 'lucide-react'

const ITEMS = [
  '32% Extrait Concentration',
  'Winter Edition 2026',
  'Grasse Cold-Pressed Botanicals',
  '12-Week Stone Maceration',
  'Hand-Numbered Crystal Flacons',
  'Complimentary Insured Delivery',
  'Haute Parfumerie · Tashkent',
]

export function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-3.5">
      <div className="marquee-track flex items-center gap-8 pr-8">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-secondary)]"
          >
            <span>{label}</span>
            <Snowflake className="h-3 w-3 text-[var(--accent)] opacity-80" />
          </div>
        ))}
      </div>
    </div>
  )
}
