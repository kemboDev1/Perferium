import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Collections() {
  const { t, setCatalogFilter } = useApp()

  const cards = [
    { num: '01', key: 'her', image: '/images/col-her.jpg', filter: 'her' },
    { num: '02', key: 'him', image: '/images/col-him.jpg', filter: 'him' },
    { num: '03', key: 'unisex', image: '/images/spotlight-noir.jpg', filter: 'unisex' },
  ]

  const handleExplore = (filter) => {
    setCatalogFilter(filter)
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="collections" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.collections.eyebrow}
          </p>
          <h2 className="font-serif-display mt-1 text-3xl font-medium text-[var(--text)] sm:text-4xl">
            {t.collections.title}
          </h2>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {t.collections.subtitle}
        </p>
      </div>

      {/* Balanced compact 3-column grid — zero giant messy images */}
      <div className="grid gap-4 sm:grid-cols-3 lg:gap-5">
        {cards.map((card, idx) => {
          const item = t.collections.items[card.key]
          return (
            <motion.button
              key={card.key}
              type="button"
              onClick={() => handleExplore(card.filter)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0f151e] text-left shadow-[var(--shadow-sm)]"
            >
              <img
                src={card.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c12]/90 via-[#080c12]/25 to-transparent" />
              <span className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#eadbc0] backdrop-blur-md">
                {card.num}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-serif-display truncate text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[#cfd8e3]">
                      {item.desc}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/12 text-white backdrop-blur-md transition-colors group-hover:border-[#ebd7b3] group-hover:bg-[#ebd7b3] group-hover:text-[#0d1219]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
