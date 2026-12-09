import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const COLORS = ['127,255,212', '0,230,184', '255,255,255']

// Lightweight canvas particles. Pauses off-screen / in background tabs; static when reduced motion is on.
export default function ParticleField({ count = 44 }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, visible = true, particles = []

    const seed = () => Array.from({ length: w < 700 ? Math.round(count * 0.45) : count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.12, vy: -(Math.random() * 0.16 + 0.03),
      a: Math.random() * 0.45 + 0.12,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    const resize = () => {
      const box = canvas.parentElement.getBoundingClientRect()
      w = box.width; h = box.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = seed()
      draw(false)
    }

    function draw(step) {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        if (step) {
          p.x += p.vx; p.y += p.vy
          if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w }
          if (p.x < -4) p.x = w + 4
          if (p.x > w + 4) p.x = -4
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.c},${p.a})`
        ctx.fill()
      }
    }

    const loop = () => {
      if (visible && !document.hidden) draw(true)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [count, reduce])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
