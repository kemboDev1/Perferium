import { AnimatePresence, motion } from 'framer-motion'
import { X, Heart, Plus, Droplets, Clock, Package } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    lang,
    t,
    favorites,
    toggleFavorite,
    addToCart,
  } = useApp()

  const p = quickViewProduct
  const isFav = p ? favorites.includes(p.id) : false
  const outOfStock = p ? p.stock <= 0 : false

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)] sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0d141d]/70 text-white backdrop-blur-md transition-colors hover:bg-[#0d141d]"
            >
              <X className="h-[18px] w-[18px]" />
            </button>

            <div className="grid sm:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-[4/3] bg-[#0c1118] sm:aspect-auto sm:min-h-[440px]">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col p-5 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {p.category.toUpperCase()} · {p.volume}
                </p>
                <h3 className="font-serif-display mt-1.5 text-3xl font-semibold text-[var(--text)]">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {p.subtitle[lang] || p.subtitle.en}
                </p>

                <p className="mt-4 text-2xl font-semibold text-[var(--text)]">${p.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {p.description[lang] || p.description.en}
                </p>

                {/* Metrics */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 text-center">
                    <Droplets className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" />
                    <p className="mt-1 text-xs font-semibold text-[var(--text)]">{p.concentration}</p>
                    <p className="text-[10px] text-[var(--text-muted)]">{t.catalog.concentration}</p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 text-center">
                    <Clock className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" />
                    <p className="mt-1 text-xs font-semibold text-[var(--text)]">{p.longevity}</p>
                    <p className="text-[10px] text-[var(--text-muted)]">{t.catalog.longevity}</p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 text-center">
                    <Package className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" />
                    <p className="mt-1 text-xs font-semibold text-[var(--text)]">{p.stock}</p>
                    <p className="text-[10px] text-[var(--text-muted)]">{t.catalog.stockLeft}</p>
                  </div>
                </div>

                {/* Notes Pyramid */}
                <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="shrink-0 font-semibold text-[var(--text-muted)]">
                      {t.catalog.notesTop}
                    </span>
                    <span className="text-right text-[var(--text)]">
                      {p.notes?.top?.[lang] || p.notes?.top?.en}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="shrink-0 font-semibold text-[var(--text-muted)]">
                      {t.catalog.notesHeart}
                    </span>
                    <span className="text-right text-[var(--text)]">
                      {p.notes?.heart?.[lang] || p.notes?.heart?.en}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="shrink-0 font-semibold text-[var(--text-muted)]">
                      {t.catalog.notesBase}
                    </span>
                    <span className="text-right text-[var(--text)]">
                      {p.notes?.base?.[lang] || p.notes?.base?.en}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => {
                      addToCart(p.id, 1)
                      setQuickViewProduct(null)
                    }}
                    className={`flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all ${
                      outOfStock
                        ? 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                        : 'bg-[var(--text)] text-[var(--bg)] hover:opacity-90'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    <span>{outOfStock ? t.catalog.outOfStock : t.catalog.addToBag}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(p.id)}
                    aria-label={isFav ? t.catalog.removeFav : t.catalog.saveFav}
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isFav
                        ? 'border-[#e06c70] bg-[#e06c70] text-white'
                        : 'border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
