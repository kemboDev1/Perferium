import { motion } from 'framer-motion'
import { ArrowRight, Snowflake } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Spotlight() {
  const { lang, t, products, addToCart, setQuickViewProduct } = useApp()
  const featured = products.find((p) => p.id === 'av-01') || products[0]

  if (!featured) return null

  const pyramid = [
    {
      label: t.catalog.notesTop,
      value: featured.notes?.top?.[lang] || featured.notes?.top?.en,
      pct: 72,
      color: 'bg-[#9ec4e6]',
    },
    {
      label: t.catalog.notesHeart,
      value: featured.notes?.heart?.[lang] || featured.notes?.heart?.en,
      pct: 88,
      color: 'bg-[#d8be92]',
    },
    {
      label: t.catalog.notesBase,
      value: featured.notes?.base?.[lang] || featured.notes?.base?.en,
      pct: 96,
      color: 'bg-[#b3925d]',
    },
  ]

  return (
    <section id="spotlight" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="lux-card frost-edge overflow-hidden rounded-[2rem]">
        <div className="grid lg:grid-cols-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden bg-[#0a0f16] lg:col-span-6 lg:aspect-auto lg:min-h-[540px]"
          >
            <img
              src="/images/spotlight-noir.jpg"
              alt="Noir de Glace bottle on dark stone"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b12]/70 via-transparent to-transparent" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0d141d]/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#e4effc] backdrop-blur-md">
              <Snowflake className="h-3.5 w-3.5 text-[#9ec4e6]" />
              {t.spotlight.badge}
            </span>
          </motion.div>

          {/* Editorial copy + Olfactory Pyramid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-14"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              {t.spotlight.eyebrow}
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-medium text-[var(--text)] sm:text-5xl lg:text-6xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.spotlight.subtitle}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.spotlight.desc}
            </p>

            {/* Animated Olfactory Pyramid */}
            <div className="mt-7 space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-4 sm:p-5">
              {pyramid.map((layer, idx) => (
                <div key={layer.label}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {layer.label}
                    </span>
                    <span className="truncate font-medium text-[var(--text)]">{layer.value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border-strong)]/40">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${layer.pct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.75, delay: 0.12 * idx, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${layer.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => addToCart(featured.id, 1)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-7 text-sm font-semibold text-[var(--bg)] transition-all hover:bg-[var(--accent)] hover:text-[#0f151e] active:scale-[0.98]"
              >
                <span>
                  {t.spotlight.cta} — ${featured.price}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(featured)}
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-[var(--border-strong)] px-6 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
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
