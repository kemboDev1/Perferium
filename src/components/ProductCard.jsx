import { motion } from 'framer-motion'
import { Heart, Plus, Eye, Snowflake } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function ProductCard({ product, index = 0 }) {
  const { lang, t, favorites, toggleFavorite, addToCart, setQuickViewProduct } = useApp()

  const isFav = favorites.includes(product.id)
  const outOfStock = product.stock <= 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.2) }}
      className="surface-card frost-edge group flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[var(--shadow-md)]"
    >
      {/* Image area */}
      <div className="relative aspect-[4/4.6] overflow-hidden bg-[var(--bg-subtle)]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => setQuickViewProduct(product)}
          className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {product.winter && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#0d141d]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#dcebfb] backdrop-blur-md">
              <Snowflake className="h-3 w-3 text-[#9ec5e6]" />
              Winter
            </span>
          )}
          {outOfStock && (
            <span className="rounded-full bg-[var(--danger)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              {t.catalog.outOfStock}
            </span>
          )}
        </div>

        {/* Favorite button — generous 40px mobile touch target */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFav ? t.catalog.removeFav : t.catalog.saveFav}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all active:scale-90 ${
            isFav
              ? 'border-[#e06c70]/60 bg-[#e06c70] text-white shadow-sm'
              : 'border-white/25 bg-[#0d141d]/55 text-white hover:bg-[#0d141d]/80'
          }`}
        >
          <Heart className={`h-[17px] w-[17px] ${isFav ? 'fill-current' : ''}`} />
        </button>

        {/* Quick view button on hover (desktop) */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="absolute bottom-3 left-3 hidden items-center gap-1.5 rounded-full border border-white/25 bg-[#0d141d]/70 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-200 hover:bg-[#0d141d]/90 group-hover:opacity-100 sm:inline-flex"
        >
          <Eye className="h-3.5 w-3.5" />
          {t.catalog.quickView}
        </button>
      </div>

      {/* Info area */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3
              onClick={() => setQuickViewProduct(product)}
              className="font-serif-display cursor-pointer truncate text-xl font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)] sm:text-2xl"
            >
              {product.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
              {product.subtitle[lang] || product.subtitle.en}
            </p>
          </div>
          <p className="shrink-0 text-base font-semibold text-[var(--text)] sm:text-lg">
            ${product.price}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
          <span>{product.volume}</span>
          <span>·</span>
          <span>{product.concentration} Extrait</span>
          {!outOfStock && product.stock <= 8 && (
            <>
              <span>·</span>
              <span className="font-medium text-[var(--warning)]">
                {product.stock} {t.catalog.stockLeft}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={() => addToCart(product.id, 1)}
          className={`mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold tracking-wide transition-all active:scale-[0.98] ${
            outOfStock
              ? 'cursor-not-allowed border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
              : 'bg-[var(--text)] text-[var(--bg)] hover:opacity-90'
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>{outOfStock ? t.catalog.outOfStock : t.catalog.addToBag}</span>
        </button>
      </div>
    </motion.article>
  )
}
