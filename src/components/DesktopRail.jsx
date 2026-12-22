import {
  Home,
  Layers,
  Sparkles,
  Snowflake,
  BookOpen,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Sun,
  Moon,
  Menu,
} from 'lucide-react'
import { useApp } from '../context/AppContext'

/**
 * Persistent architectural glass sidebar rail on desktop (lg+)
 * giving immediate 1-click access to store sections, favorites, bag,
 * atmosphere toggles, and the Admin Panel.
 */
export function DesktopRail() {
  const {
    t,
    theme,
    toggleTheme,
    snowMode,
    toggleSnow,
    favorites,
    cartCount,
    setSidebarOpen,
    setFavoritesOpen,
    setCartOpen,
    openAdminRequest,
    isAdminAuth,
  } = useApp()

  const navItems = [
    { href: '#top', label: 'Home', icon: Home },
    { href: '#collections', label: t.nav.collections, icon: Layers },
    { href: '#catalog', label: t.nav.catalog, icon: Sparkles },
    { href: '#spotlight', label: t.nav.atelier, icon: Snowflake },
    { href: '#story', label: t.nav.story, icon: BookOpen },
  ]

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <aside
      aria-label="Atelier Sidebar"
      className="surface-glass fixed inset-y-0 left-0 z-40 hidden w-[72px] flex-col items-center justify-between border-r border-[var(--border)] py-4 lg:flex"
    >
      {/* Top: Brand Mark + Full Menu trigger */}
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => scrollTo('#top')}
          title={t.brand}
          className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-transform hover:scale-105"
        >
          <img src="/favicon.svg" alt="Aurevail" className="h-9 w-9 rounded-xl" />
        </button>

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          title={t.nav.menu}
          aria-label={t.nav.menu}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Menu className="h-[18px] w-[18px]" />
        </button>
      </div>

      {/* Middle: Section Navigation */}
      <nav className="flex flex-col items-center gap-1.5">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollTo(item.href)}
              title={item.label}
              aria-label={item.label}
              className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              <Icon className="h-[18px] w-[18px]" />
              <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)] opacity-0 shadow-[var(--shadow-md)] transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          )
        })}

        <div className="my-2 h-px w-6 bg-[var(--border-strong)]" />

        <button
          type="button"
          onClick={() => setFavoritesOpen(true)}
          title={t.nav.favorites}
          aria-label={t.nav.favorites}
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          <Heart className="h-[18px] w-[18px]" />
          {favorites.length > 0 && (
            <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold text-[#10151c]">
              {favorites.length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          title={t.nav.cart}
          aria-label={t.nav.cart}
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-all hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          <ShoppingBag className="h-[18px] w-[18px]" />
          {cartCount > 0 && (
            <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold text-[#10151c]">
              {cartCount}
            </span>
          )}
        </button>
      </nav>

      {/* Bottom: Controls + Admin Panel */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={toggleSnow}
          title={snowMode ? t.controls.snowOn : t.controls.snowOff}
          aria-label={t.controls.toggleSnow}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
            snowMode
              ? 'border-[var(--frost)]/50 bg-[var(--frost-soft)] text-[var(--frost)]'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <Snowflake className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={theme === 'dark' ? t.controls.lightMode : t.controls.darkMode}
          aria-label={t.controls.toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={openAdminRequest}
          title={t.nav.admin}
          aria-label={t.nav.admin}
          className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all ${
            isAdminAuth
              ? 'border-[var(--accent)] bg-[var(--accent)] text-[#0f151e]'
              : 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0f151e]'
          }`}
        >
          <ShieldCheck className="h-[18px] w-[18px]" />
          <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)] opacity-0 shadow-[var(--shadow-md)] transition-opacity group-hover:opacity-100">
            {t.nav.admin}
          </span>
        </button>
      </div>
    </aside>
  )
}
