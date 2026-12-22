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
      className="relative flex min-h-[92vh] items-end overflow-hidden bg-[#0c1118] pt-24 sm:min-h-screen sm:items-center"
    >
      {/* Background campaign image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-winter.jpg"
          alt="Aurevail winter perfume flacon on dark slate"
          className="h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        {/* Balanced scrim for guaranteed text legibility in both modes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f15] via-[#0b0f15]/70 to-[#0b0f15]/30 sm:bg-gradient-to-r sm:from-[#0b0f15]/92 sm:via-[#0b0f15]/58 sm:to-[#0b0f15]/15" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8dcc5] backdrop-blur-md"
          >
            <Snowflake className="h-3.5 w-3.5 text-[#a9c8e6]" />
            <span>{t.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-5xl font-medium leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {t.hero.titleLine1}
            <br />
            <span className="italic text-[#dfd0b3]">{t.hero.titleLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-md text-sm leading-relaxed text-[#cfd8e3] sm:text-base"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTA Buttons — clean mobile tap targets */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => goToCatalog('all')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#dfd0b3] px-6 text-sm font-semibold text-[#10151c] transition-all hover:bg-[#eadec7] active:scale-[0.99]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => goToCatalog('winter')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#dfd0b3]/60 hover:bg-white/14"
            >
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          {/* Compact metrics strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/14 pt-6 sm:mt-12 sm:gap-6"
          >
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white sm:text-3xl">32%</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">{t.hero.stat1Label}</p>
            </div>
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white sm:text-3xl">250</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">{t.hero.stat2Label}</p>
            </div>
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white sm:text-3xl">16+</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">{t.hero.stat3Label}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
