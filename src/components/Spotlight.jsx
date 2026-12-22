import { motion } from 'framer-motion'
import { ArrowRight, Snowflake } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Spotlight() {
  const { t, products, addToCart, setQuickViewProduct } = useApp()
  const featured = products.find((p) => p.id === 'av-01') || products[0]

  if (!featured) return null

  return (
    <section id="spotlight" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="surface-card frost-edge overflow-hidden rounded-3xl">
        <div className="grid lg:grid-cols-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden bg-[#0c1118] lg:col-span-6 lg:aspect-auto lg:min-h-[480px]"
          >
            <img
              src="/images/spotlight-noir.jpg"
              alt="Noir de Glace bottle on dark stone"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0d141d]/75 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#dcebfb] backdrop-blur-md">
              <Snowflake className="h-3.5 w-3.5 text-[#9ec5e6]" />
              {t.spotlight.badge}
            </span>
          </motion.div>

          {/* Editorial copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-14"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.spotlight.eyebrow}
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-medium text-[var(--text)] sm:text-5xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t.spotlight.subtitle}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.spotlight.desc}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => addToCart(featured.id, 1)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.99]"
              >
                <span>
                  {t.spotlight.cta} — ${featured.price}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(featured)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--border-strong)] px-6 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                {t.catalog.quickView}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
