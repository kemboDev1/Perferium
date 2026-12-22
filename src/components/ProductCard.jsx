import { motion } from 'framer-motion'
import { Heart, Plus, Snowflake } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function ProductCard({ product, index = 0 }) {
  const { lang, t, favorites, toggleFavorite, addToCart, setQuickViewProduct } = useApp()

  const isFav = favorites.includes(product.id)
  const outOfStock = product.stock <= 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.15) }}
      className="lux-card frost-edge group flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Crisp square 1:1 image frame — uniform, tidy, never oversized */}
      <div className="relative aspect-square overflow-hidden bg-[var(--bg-subtle)]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => setQuickViewProduct(product)}
          className="h-full w-full cursor-pointer object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {product.winter && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#0b111a]/75 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#e2eefb] backdrop-blur-md">
            <Snowflake className="h-2.5 w-2.5 text-[#9ec4e6]" />
            Winter
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFav ? t.catalog.removeFav : t.catalog.saveFav}
          className={`absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all active:scale-90 ${
            isFav
              ? 'border-[#e06c70]/60 bg-[#e06c70] text-white'
              : 'border-white/25 bg-[#0b111a]/55 text-white hover:bg-[#0b111a]/85'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Compact aligned info */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="font-serif-display cursor-pointer truncate text-lg font-semibold leading-tight text-[var(--text)] transition-colors hover:text-[var(--accent)] sm:text-xl"
          >
            {product.name}
          </h3>
          <span className="shrink-0 text-sm font-semibold text-[var(--accent)] sm:text-base">
            ${product.price}
          </span>
        </div>

        <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-secondary)]">
          {product.subtitle[lang] || product.subtitle.en}
        </p>

        <div className="mt-2 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
          <span>
            {product.volume} · {product.concentration}
          </span>
          {outOfStock ? (
            <span className="font-semibold text-[var(--danger)]">{t.catalog.outOfStock}</span>
          ) : (
            product.stock <= 8 && (
              <span className="font-semibold text-[var(--warning)]">
                {product.stock} {t.catalog.stockLeft}
              </span>
            )
          )}
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={() => addToCart(product.id, 1)}
          className={`mt-3 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all active:scale-[0.98] ${
            outOfStock
              ? 'cursor-not-allowed border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
              : 'bg-[var(--text)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[#0f151e]'
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{outOfStock ? t.catalog.outOfStock : t.catalog.addToBag}</span>
        </button>
      </div>
    </motion.article>
  )
}
