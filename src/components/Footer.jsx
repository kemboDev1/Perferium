import { useApp } from '../context/AppContext'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t, storeInfo, setCatalogFilter } = useApp()

  const go = (href, filter) => {
    if (filter) setCatalogFilter(filter)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="Aurevail" className="h-8 w-8 rounded-lg" />
              <span className="font-serif-display text-2xl font-semibold text-[var(--text)]">
                {t.brand}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
              {t.footer.desc}
            </p>
          </div>

          {/* Explore */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.footer.colExplore}
            </p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <button
                  type="button"
                  onClick={() => go('#catalog', 'winter')}
                  className="hover:text-[var(--accent)]"
                >
                  {t.catalog.winter}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('#catalog', 'her')}
                  className="hover:text-[var(--accent)]"
                >
                  {t.catalog.her}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('#catalog', 'him')}
                  className="hover:text-[var(--accent)]"
                >
                  {t.catalog.him}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('#catalog', 'unisex')}
                  className="hover:text-[var(--accent)]"
                >
                  {t.catalog.unisex}
                </button>
              </li>
            </ul>
          </div>

          {/* Boutique */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.footer.colBoutique}
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li>{storeInfo.address}</li>
              <li>{storeInfo.phone}</li>
              <li>{storeInfo.email}</li>
            </ul>
          </div>

          {/* Legal / STIR */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.footer.colLegal}
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li className="font-medium text-[var(--text)]">{storeInfo.legalEntity}</li>
              <li>
                {t.footer.stirLabel}:{' '}
                <span className="font-mono font-semibold text-[var(--text)]">
                  {storeInfo.stir}
                </span>
              </li>
              <li>OKED: {storeInfo.oked}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {CURRENT_YEAR} {storeInfo.storeName}. {t.footer.rights}
          </p>
          <p className="tracking-wide">{t.brandSub}</p>
        </div>
      </div>
    </footer>
  )
}
