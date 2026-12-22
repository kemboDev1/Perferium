import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Snowflake, Plus, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Hero() {
  const { t, lang, products, setCatalogFilter, addToCart, setQuickViewProduct } = useApp()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const heroProduct = products.find((p) => p.id === 'av-01') || products[0]

  const goToCatalog = (filter = 'all') => {
    setCatalogFilter(filter)
    document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-end overflow-hidden bg-[#070b12] pt-24 sm:min-h-screen sm:items-center"
    >
      {/* Parallax background campaign image */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-winter.jpg"
          alt="Aurevail winter perfume flacon on dark slate"
          className="h-full w-full object-cover object-[74%_center] sm:object-center"
        />
      </motion.div>

      {/* Architectural dark & frost scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/72 to-[#070b12]/30 sm:bg-gradient-to-r sm:from-[#070b12]/94 sm:via-[#070b12]/62 sm:to-[#070b12]/18" />
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Subtle ambient light bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#d8be92]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-10 h-[360px] w-[360px] rounded-full bg-[#9ec4e6]/12 blur-[110px]"
      />

      {/* Main Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left editorial headline */}
          <div className="max-w-xl lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#eadbc0] backdrop-blur-md"
            >
              <Snowflake className="h-3.5 w-3.5 text-[#a9c8e6]" />
              <span>{t.hero.eyebrow}</span>
              <span className="h-1 w-1 rounded-full bg-[#d8be92]" />
              <span className="text-[#a9c8e6]">NO. 001 / 250</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[5.25rem]"
            >
              {t.hero.titleLine1}
              <br />
              <span className="gold-text italic">{t.hero.titleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-md text-sm leading-relaxed text-[#cfd8e3] sm:text-base"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => goToCatalog('all')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ebd7b3] to-[#cbb082] px-7 text-sm font-semibold text-[#0d1219] shadow-[0_12px_32px_rgba(216,190,146,0.28)] transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => goToCatalog('winter')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#d8be92]/70 hover:bg-white/14"
              >
                {t.hero.ctaSecondary}
              </button>
            </motion.div>

            {/* Metrics strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/14 pt-6 sm:mt-12 sm:gap-6"
            >
              <div>
                <p className="font-serif-display text-3xl font-semibold text-white sm:text-4xl">
                  32%
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">
                  {t.hero.stat1Label}
                </p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-semibold text-white sm:text-4xl">
                  250
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">
                  {t.hero.stat2Label}
                </p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-semibold text-white sm:text-4xl">
                  16+
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#a9b6c5]">
                  {t.hero.stat3Label}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right floating glass showcase card (Desktop Demo Day focal piece) */}
          {heroProduct && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-[320px] rounded-3xl border border-white/15 bg-[#0c121b]/65 p-4 text-white shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#eadbc0] backdrop-blur-md">
                    {t.spotlight.eyebrow}
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium leading-none">
                      {heroProduct.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#b5c2d1]">
                      {heroProduct.subtitle[lang] || heroProduct.subtitle.en}
                    </p>
                  </div>
                  <span className="text-lg font-semibold text-[#ebd7b3]">${heroProduct.price}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(heroProduct)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/8 text-xs font-semibold text-white transition-colors hover:bg-white/16"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{t.catalog.quickView}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(heroProduct.id, 1)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#ebd7b3] text-xs font-semibold text-[#0d1219] transition-opacity hover:opacity-90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{t.catalog.addToBag}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  )
}
