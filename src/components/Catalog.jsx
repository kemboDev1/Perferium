import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ProductCard } from './ProductCard'

export function Catalog() {
  const { products, lang, t, catalogFilter, setCatalogFilter } = useApp()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')

  const filters = [
    { key: 'all', label: t.catalog.all },
    { key: 'winter', label: t.catalog.winter },
    { key: 'her', label: t.catalog.her },
    { key: 'him', label: t.catalog.him },
    { key: 'unisex', label: t.catalog.unisex },
  ]

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = products.filter((p) => {
      if (catalogFilter === 'winter' && !p.winter) return false
      if (catalogFilter !== 'all' && catalogFilter !== 'winter' && p.category !== catalogFilter) {
        return false
      }
      if (!q) return true
      const sub = (p.subtitle[lang] || p.subtitle.en || '').toLowerCase()
      const notes = [
        p.notes?.top?.[lang] || p.notes?.top?.en || '',
        p.notes?.heart?.[lang] || p.notes?.heart?.en || '',
        p.notes?.base?.[lang] || p.notes?.base?.en || '',
      ]
        .join(' ')
        .toLowerCase()
      return p.name.toLowerCase().includes(q) || sub.includes(q) || notes.includes(q)
    })

    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price)
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [products, catalogFilter, search, sort, lang])

  return (
    <section
      id="catalog"
      className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.catalog.eyebrow}
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl lg:text-5xl">
              {t.catalog.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Filter bar */}
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category pills */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {filters.map((f) => {
              const active = catalogFilter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setCatalogFilter(f.key)}
                  className={`relative min-h-[40px] shrink-0 rounded-full border px-4 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-transparent text-[var(--bg)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[var(--text)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              )
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-60">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-10 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="min-h-[42px] w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-9 pr-8 text-xs font-semibold text-[var(--text)] focus:border-[var(--accent)] focus:outline-none sm:w-auto"
              >
                <option value="featured">{t.catalog.sortFeatured}</option>
                <option value="low">{t.catalog.sortLow}</option>
                <option value="high">{t.catalog.sortHigh}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <p className="text-sm text-[var(--text-secondary)]">{t.catalog.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setCatalogFilter('all')
              }}
              className="mt-4 min-h-[42px] rounded-xl border border-[var(--border)] px-5 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
