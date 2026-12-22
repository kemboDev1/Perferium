import { AnimatePresence, motion } from 'framer-motion'
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function FavoritesDrawer() {
  const {
    favoritesOpen,
    setFavoritesOpen,
    favorites,
    products,
    lang,
    t,
    toggleFavorite,
    clearFavorites,
    addToCart,
    setCartOpen,
  } = useApp()

  const favProducts = products.filter((p) => favorites.includes(p.id))

  const handleMoveAll = () => {
    favProducts.forEach((p) => {
      if (p.stock > 0) addToCart(p.id, 1)
    })
    setFavoritesOpen(false)
    setCartOpen(true)
  }

  return (
    <AnimatePresence>
      {favoritesOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFavoritesOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 290 }}
            className="fixed inset-y-0 right-0 z-50 flex w-[92vw] max-w-[400px] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--text)]">
                  {t.favorites.title}
                </h2>
                <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                  {favProducts.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFavoritesOpen(false)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {favProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                    <Heart className="h-6 w-6" />
                  </div>
                  <p className="font-serif-display text-2xl font-medium text-[var(--text)]">
                    {t.favorites.emptyTitle}
                  </p>
                  <p className="mt-1.5 max-w-[240px] text-xs text-[var(--text-secondary)]">
                    {t.favorites.emptyDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFavoritesOpen(false)
                      document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="mt-5 min-h-[44px] rounded-xl bg-[var(--text)] px-5 text-xs font-semibold text-[var(--bg)]"
                  >
                    {t.favorites.browse}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {favProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-20 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif-display truncate text-lg font-semibold text-[var(--text)]">
                          {p.name}
                        </h3>
                        <p className="truncate text-[11px] text-[var(--text-secondary)]">
                          {p.subtitle[lang] || p.subtitle.en}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text)]">
                            ${p.price}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleFavorite(p.id)}
                              aria-label="Remove"
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--danger)]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={p.stock <= 0}
                              onClick={() => addToCart(p.id, 1)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--text)] px-3 text-[11px] font-semibold text-[var(--bg)] hover:opacity-90 disabled:opacity-40"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              <span>{t.catalog.addToBag}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {favProducts.length > 0 && (
              <div className="border-t border-[var(--border)] p-5">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={clearFavorites}
                    className="min-h-[46px] rounded-xl border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--danger)]"
                  >
                    {t.favorites.clear}
                  </button>
                  <button
                    type="button"
                    onClick={handleMoveAll}
                    className="min-h-[46px] flex-1 rounded-xl bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
                  >
                    {t.favorites.moveAll}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
