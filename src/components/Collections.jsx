import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Collections() {
  const { t, setCatalogFilter } = useApp()

  const handleExplore = (filter) => {
    setCatalogFilter(filter)
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="mb-10 flex flex-col gap-3 sm:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            {t.collections.eyebrow}
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-5xl">
            {t.collections.title}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
          {t.collections.subtitle}
        </p>
      </div>

      {/* Editorial Asymmetric Grid */}
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Featured Large Card — Pour Elle */}
        <motion.button
          type="button"
          onClick={() => handleExplore('her')}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[#101620] text-left shadow-[var(--shadow-md)] lg:col-span-7 lg:aspect-auto lg:min-h-[540px]"
        >
          <img
            src="/images/col-her.jpg"
            alt={t.collections.items.her.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080c12]/90 via-[#080c12]/25 to-transparent" />
          <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#eadbc0] backdrop-blur-md">
            01
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-serif-display text-3xl font-medium text-white sm:text-4xl lg:text-5xl">
                  {t.collections.items.her.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#d4dde8]">
                  {t.collections.items.her.desc}
                </p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/12 text-white backdrop-blur-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#ebd7b3] group-hover:bg-[#ebd7b3] group-hover:text-[#0d1219]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </motion.button>

        {/* Right Stacked Cards — Pour Lui & Atelier Unisex */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
          {[
            { num: '02', key: 'him', image: '/images/col-him.jpg', filter: 'him' },
            { num: '03', key: 'unisex', image: '/images/spotlight-noir.jpg', filter: 'unisex' },
          ].map((card, idx) => {
            const item = t.collections.items[card.key]
            return (
              <motion.button
                key={card.key}
                type="button"
                onClick={() => handleExplore(card.filter)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 * (idx + 1) }}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[#101620] text-left shadow-[var(--shadow-sm)] lg:aspect-auto lg:min-h-[258px]"
              >
                <img
                  src={card.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080c12]/90 via-[#080c12]/30 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-[#eadbc0] backdrop-blur-md">
                  {card.num}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-white sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#cfd8e3] sm:text-sm">{item.desc}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#ebd7b3] group-hover:bg-[#ebd7b3] group-hover:text-[#0d1219]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
