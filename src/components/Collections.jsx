import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Collections() {
  const { t, setCatalogFilter } = useApp()

  const cards = [
    {
      key: 'her',
      image: '/images/col-her.jpg',
      filter: 'her',
    },
    {
      key: 'him',
      image: '/images/col-him.jpg',
      filter: 'him',
    },
    {
      key: 'unisex',
      image: '/images/spotlight-noir.jpg',
      filter: 'unisex',
    },
  ]

  const handleExplore = (filter) => {
    setCatalogFilter(filter)
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mb-10 flex flex-col gap-3 sm:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.collections.eyebrow}
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl lg:text-5xl">
            {t.collections.title}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
          {t.collections.subtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {cards.map((card, idx) => {
          const item = t.collections.items[card.key]
          return (
            <motion.button
              key={card.key}
              type="button"
              onClick={() => handleExplore(card.filter)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#11161e] text-left shadow-[var(--shadow-sm)]"
            >
              <img
                src={card.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f15]/90 via-[#0b0f15]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#cfd8e3] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="h-4 w-4" />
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
