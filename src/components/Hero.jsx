import { motion } from 'framer-motion'
import { ArrowDownRight, Snowflake } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Hero() {
  const { t, setCatalogFilter } = useApp()

  const goToCatalog = (filter = 'all') => {
    setCatalogFilter(filter)
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[540px] h-[78vh] max-h-[680px] items-center overflow-hidden bg-[#080c13] pt-16"
    >
      {/* Clean full-bleed background photograph */}
      <img
        src="/images/hero-winter.jpg"
        alt="Aurevail winter perfume flacon on dark slate"
        className="absolute inset-0 h-full w-full object-cover object-[75%_center] sm:object-[68%_center]"
      />

      {/* Crisp balanced scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b12]/94 via-[#070b12]/62 to-[#070b12]/16" />
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#eadbc0] backdrop-blur-md"
          >
            <Snowflake className="h-3 w-3 text-[#a9c8e6]" />
            <span>{t.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-serif-display text-4xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl"
          >
            {t.hero.titleLine1}
            <br />
            <span className="gold-text italic">{t.hero.titleLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-[#cbd5e1]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => goToCatalog('all')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ebd7b3] to-[#cbb082] px-5 text-xs font-semibold tracking-wide text-[#0d1219] transition-all hover:brightness-105 active:scale-[0.98] sm:text-sm"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => goToCatalog('winter')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/8 px-5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#d8be92]/70 hover:bg-white/14 sm:text-sm"
            >
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          <div className="mt-8 grid max-w-sm grid-cols-3 gap-4 border-t border-white/14 pt-4">
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white">32%</p>
              <p className="text-[10px] text-[#9fb0c3]">{t.hero.stat1Label}</p>
            </div>
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white">250</p>
              <p className="text-[10px] text-[#9fb0c3]">{t.hero.stat2Label}</p>
            </div>
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white">16+</p>
              <p className="text-[10px] text-[#9fb0c3]">{t.hero.stat3Label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
