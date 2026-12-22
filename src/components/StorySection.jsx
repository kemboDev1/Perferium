import { useState } from 'react'
import { motion } from 'framer-motion'
import { Snowflake, Clock, Gem, ArrowRight, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { testimonials } from '../data/initialData'
import { notifyNewSubscriber } from '../utils/telegram'

export function StorySection() {
  const { lang, t, pushToast, storeInfo } = useApp()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const pillars = [
    { icon: Snowflake, title: t.story.p1Title, desc: t.story.p1Desc },
    { icon: Clock, title: t.story.p2Title, desc: t.story.p2Desc },
    { icon: Gem, title: t.story.p3Title, desc: t.story.p3Desc },
  ]

  const handleSubscribe = (e) => {
    e.preventDefault()
    const cleanEmail = email.trim()
    if (!cleanEmail) return
    setSubscribed(true)
    setEmail('')
    pushToast(t.newsletter.success)
    void notifyNewSubscriber(cleanEmail, storeInfo)
  }

  return (
    <section
      id="story"
      className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Craftsmanship Pillars */}
        <div className="mb-10 max-w-xl sm:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.story.eyebrow}
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl lg:text-5xl">
            {t.story.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.story.subtitle}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="surface-card frost-edge rounded-2xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif-display text-2xl font-medium text-[var(--text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.testimonials.eyebrow}
            </p>
            <h3 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl">
              {t.testimonials.title}
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="surface-card rounded-2xl p-6"
              >
                <p className="font-serif-display text-xl italic leading-snug text-[var(--text)]">
                  “{item.quote[lang] || item.quote.en}”
                </p>
                <footer className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--text-secondary)]">{item.author}</span>
                  <span>{item.city}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>

        {/* Private Ledger Newsletter */}
        <div className="surface-card frost-edge mt-16 overflow-hidden rounded-3xl p-6 sm:mt-20 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                {t.newsletter.eyebrow}
              </p>
              <h3 className="font-serif-display mt-2 text-3xl font-medium text-[var(--text)] sm:text-4xl">
                {t.newsletter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.newsletter.subtitle}
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[var(--success)]/35 bg-[var(--success)]/10 px-5 text-sm font-medium text-[var(--success)]">
                <Check className="h-4 w-4" />
                <span>{t.newsletter.success}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="min-h-[48px] flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <span>{t.newsletter.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
