import { useEffect, useState } from 'react'
import { Heart, ShoppingBag, Sun, Moon, Snowflake, Menu } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { LANGUAGES } from '../i18n/translations'

export function Navbar() {
  const {
    theme,
    toggleTheme,
    snowMode,
    toggleSnow,
    lang,
    setLang,
    t,
    favorites,
    cartCount,
    setSidebarOpen,
    setFavoritesOpen,
    setCartOpen,
  } = useApp()

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'surface-glass border-b shadow-[var(--shadow-sm)] py-2.5'
          : 'bg-gradient-to-b from-black/50 to-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Left: Sidebar Trigger + Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label={t.nav.menu}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Menu className="h-[18px] w-[18px]" />
          </button>

          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap"
          >
            <img
              src="/favicon.svg"
              alt="Aurevail mark"
              className="h-8 w-8 rounded-lg shadow-sm"
            />
            <span className="font-serif-display text-xl font-semibold tracking-wide text-[var(--text)] sm:text-2xl">
              {t.brand}
            </span>
          </a>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {[
            { href: '#collections', label: t.nav.collections },
            { href: '#catalog', label: t.nav.catalog },
            { href: '#spotlight', label: t.nav.atelier },
            { href: '#story', label: t.nav.story },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium tracking-wide transition-colors hover:text-[var(--accent)] ${
                scrolled ? 'text-[var(--text-secondary)]' : 'text-[var(--text)]/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher (hidden on very small phone, available in sidebar) */}
          <div className="hidden items-center rounded-xl border border-[var(--border)] bg-[var(--surface-glass)] p-0.5 md:flex">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold tracking-wide transition-all ${
                  lang === l.code
                    ? 'bg-[var(--text)] text-[var(--bg)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Snow Toggle */}
          <button
            type="button"
            onClick={toggleSnow}
            aria-label={t.controls.toggleSnow}
            title={snowMode ? t.controls.snowOn : t.controls.snowOff}
            className={`hidden h-10 w-10 items-center justify-center rounded-xl border transition-colors sm:flex ${
              snowMode
                ? 'border-[var(--frost)]/50 bg-[var(--frost-soft)] text-[var(--frost)]'
                : 'border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text-secondary)] hover:text-[var(--text)]'
            }`}
          >
            <Snowflake className="h-[17px] w-[17px]" />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.controls.toggleTheme}
            title={theme === 'dark' ? t.controls.lightMode : t.controls.darkMode}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[17px] w-[17px]" />
            ) : (
              <Moon className="h-[17px] w-[17px]" />
            )}
          </button>

          {/* Favorites */}
          <button
            type="button"
            onClick={() => setFavoritesOpen(true)}
            aria-label={t.nav.favorites}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-glass)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Heart className="h-[17px] w-[17px]" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-[#10151c]">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={t.nav.cart}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--text)] text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <ShoppingBag className="h-[17px] w-[17px]" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-[#10151c]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
