import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ShieldCheck, Eye, EyeOff } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function AdminLoginModal() {
  const { adminLoginOpen, setAdminLoginOpen, loginAdmin, t } = useApp()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = loginAdmin(username, password)
    if (ok) {
      setUsername('')
      setPassword('')
      setError(false)
    } else {
      setError(true)
    }
  }

  return (
    <AnimatePresence>
      {adminLoginOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAdminLoginOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setAdminLoginOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--text)] text-[var(--bg)]">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <h2 className="font-serif-display text-3xl font-semibold text-[var(--text)]">
              {t.adminLogin.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {t.adminLogin.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.adminLogin.username}
                </label>
                <input
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value)
                    setError(false)
                  }}
                  placeholder={t.adminLogin.usernamePlaceholder}
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.adminLogin.password}
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setError(false)
                    }}
                    placeholder={t.adminLogin.passwordPlaceholder}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] pl-4 pr-11 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-[var(--danger)]/35 bg-[var(--danger)]/10 px-3.5 py-2.5 text-xs font-medium text-[var(--danger)]">
                  {t.adminLogin.error}
                </p>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[var(--text)] text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                {t.adminLogin.submit}
              </button>

              <p className="text-center text-[11px] text-[var(--text-muted)]">
                {t.adminLogin.hint}
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
