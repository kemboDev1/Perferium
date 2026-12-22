import { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

/**
 * Ultra-lightweight canvas snowfall for winter atmosphere.
 * Respects reduced-motion, caps flake count on mobile, and pauses on hidden tabs.
 */
export function SnowCanvas() {
  const canvasRef = useRef(null)
  const { snowMode, theme } = useApp()

  useEffect(() => {
    if (!snowMode) return
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let rafId = null
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const isMobile = width < 768
    const count = isMobile ? 22 : 42

    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.7,
      vy: Math.random() * 0.45 + 0.22,
      vx: (Math.random() - 0.5) * 0.24,
      alpha: Math.random() * 0.45 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      const baseColor = theme === 'dark' ? '220, 236, 255' : '116, 146, 178'

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i]
        f.y += f.vy
        f.x += f.vx + Math.sin(time * 0.0005 + f.phase) * 0.16

        if (f.y > height + 8) {
          f.y = -8
          f.x = Math.random() * width
        }
        if (f.x > width + 8) f.x = -8
        if (f.x < -8) f.x = width + 8

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${baseColor}, ${f.alpha})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId)
        rafId = null
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw)
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    rafId = requestAnimationFrame(draw)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [snowMode, theme])

  if (!snowMode) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  )
}
