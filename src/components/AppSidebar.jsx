import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  ShieldCheck,
  Sun,
  Moon,
  Snowflake,
  Heart,
  ShoppingBag,
  ArrowRight,
  LogOut,
  Sparkles,
  Layers,
  BookOpen,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { LANGUAGES } from '../i18n/translations'

export function AppSidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    theme,
    toggleTheme,
    snowMode,
    toggleSnow,
    lang,
    setLang,
    t,
    favorites,
    cartCount,
    setFavoritesOpen,
    setCartOpen,
    isAdminAuth,
    openAdminRequest,
    logoutAdmin,
    storeInfo,
  } = useApp()

  const closeAndNavigate = (href) => {
    setSidebarOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 290 }}
            aria-label={t.nav.menu}
            className="fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-[330px] flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <img src="/favicon.svg" alt="Aurevail" className="h-9 w-9 rounded-xl" />
                <div>
                  <p className="font-serif-display text-xl font-semibold leading-none text-[var(--text)]">
                    {t.brand}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {t.brandSub}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* Navigation Links */}
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.sidebar.navigation}
                </p>
                <div className="space-y-1">
                  {[
                    { href: '#collections', label: t.nav.collections, icon: Layers },
                    { href: '#catalog', label: t.nav.catalog, icon: Sparkles },
                    { href: '#spotlight', label: t.nav.atelier, icon: Snowflake },
                    { href: '#story', label: t.nav.story, icon: BookOpen },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => closeAndNavigate(item.href)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)]"
                      >
                        <Icon className="h-4 w-4 text-[var(--accent)]" />
                        <span>{item.label}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false)
                      setFavoritesOpen(true)
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                  >
                    <Heart className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{t.nav.favorites}</span>
                    {favorites.length > 0 && (
                      <span className="rounded-full bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
                        {favorites.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false)
                      setCartOpen(true)
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{t.nav.cart}</span>
                    {cartCount > 0 && (
                      <span className="rounded-full bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
                        {cartCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Preferences: Language, Theme, Snow */}
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.sidebar.preferences}
                </p>

                {/* Language */}
                <div className="mb-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-2">
                  <div className="grid grid-cols-3 gap-1">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLang(l.code)}
                        className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all ${
                          lang === l.code
                            ? 'bg-[var(--text)] text-[var(--bg)] shadow-sm'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme & Snow Toggles */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex min-h-[46px] w-full items-center justify-between rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="flex items-center gap-2.5">
                      {theme === 'dark' ? (
                        <Moon className="h-4 w-4 text-[var(--accent)]" />
                      ) : (
                        <Sun className="h-4 w-4 text-[var(--accent)]" />
                      )}
                      {t.sidebar.theme}
                    </span>
                    <span className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                      {theme === 'dark' ? t.controls.darkMode : t.controls.lightMode}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleSnow}
                    className={`flex min-h-[46px] w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      snowMode
                        ? 'border-[var(--frost)]/50 bg-[var(--frost-soft)] text-[var(--text)]'
                        : 'border-[var(--border)] text-[var(--text)] hover:border-[var(--frost)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Snowflake className="h-4 w-4 text-[var(--frost)]" />
                      {t.sidebar.snow}
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        snowMode
                          ? 'bg-[var(--frost)] text-white'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {snowMode ? t.controls.snowOn : t.controls.snowOff}
                    </span>
                  </button>
                </div>
              </div>

              {/* Admin Panel Access inside Sidebar (explicitly requested) */}
              <div className="rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--text)] text-[var(--bg)]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[var(--text)]">
                      {t.sidebar.adminAccess}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {t.sidebar.adminSubtitle}
                    </p>
                  </div>
                </div>

                {isAdminAuth ? (
                  <div className="mt-3.5 space-y-2">
                    <button
                      type="button"
                      onClick={openAdminRequest}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                    >
                      <span>{t.sidebar.openDashboard}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={logoutAdmin}
                      className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--danger)]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>{t.sidebar.signOut}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openAdminRequest}
                    className="mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                  >
                    <span>{t.nav.admin}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Footer STIR meta */}
            <div className="border-t border-[var(--border)] px-5 py-3.5 text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center justify-between">
                <span>{t.footer.stirLabel}</span>
                <span className="font-mono font-medium text-[var(--text-secondary)]">
                  {storeInfo.stir}
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
