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
    <section id="spotlight" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="lux-card frost-edge overflow-hidden rounded-3xl">
        <div className="grid md:grid-cols-12">
          {/* Controlled compact image height */}
          <div className="relative h-[280px] overflow-hidden bg-[#0a0f16] md:col-span-5 md:h-auto md:min-h-[380px]">
            <img
              src="/images/spotlight-noir.jpg"
              alt="Noir de Glace bottle on dark stone"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0d141d]/75 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#e4effc] backdrop-blur-md">
              <Snowflake className="h-3 w-3 text-[#9ec4e6]" />
              {t.spotlight.badge}
            </span>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7 lg:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.spotlight.eyebrow}
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t.spotlight.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.spotlight.desc}
            </p>

            {/* Compact Olfactory Pyramid */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3.5 sm:p-4">
              {pyramid.map((layer, idx) => (
                <div key={layer.label}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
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
                      transition={{ duration: 0.7, delay: 0.1 * idx }}
                      className={`h-full rounded-full ${layer.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(featured.id, 1)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-5 text-xs font-semibold text-[var(--bg)] transition-all hover:bg-[var(--accent)] hover:text-[#0f151e] sm:text-sm"
              >
                <span>
                  {t.spotlight.cta} — ${featured.price}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(featured)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border-strong)] px-5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] sm:text-sm"
              >
                {t.catalog.quickView}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
