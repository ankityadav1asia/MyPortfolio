"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: 0 | 1 | 2 }

/**
 * A drifting constellation: nodes link when close and reach toward the cursor.
 * Pauses off-screen and in background tabs; draws one still frame for reduced motion.
 */
export function NeuralCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const LINK = 140
    const REACH = 190
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999 }

    let palette = readPalette()
    function readPalette() {
      const s = getComputedStyle(document.documentElement)
      return [
        s.getPropertyValue("--accent").trim() || "#f5b453",
        s.getPropertyValue("--accent-2").trim() || "#f05f7a",
        s.getPropertyValue("--accent-4").trim() || "#7dd3e8",
        s.getPropertyValue("--foreground").trim() || "#ffffff",
      ]
    }

    function seed() {
      const rect = canvas!.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(28, Math.min(86, Math.round((w * h) / 15000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        hue: (Math.random() < 0.16 ? (Math.random() < 0.5 ? 1 : 2) : 0) as 0 | 1 | 2,
      }))
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h)
      const [a, b, c, fg] = palette

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const d = Math.hypot(dx, dy)
          if (d < LINK) {
            ctx!.globalAlpha = (1 - d / LINK) * 0.22
            ctx!.strokeStyle = fg
            ctx!.lineWidth = 0.7
            ctx!.beginPath()
            ctx!.moveTo(n.x, n.y)
            ctx!.lineTo(m.x, m.y)
            ctx!.stroke()
          }
        }
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        if (md < REACH) {
          ctx!.globalAlpha = (1 - md / REACH) * 0.75
          ctx!.strokeStyle = a
          ctx!.lineWidth = 1
          ctx!.beginPath()
          ctx!.moveTo(n.x, n.y)
          ctx!.lineTo(mouse.x, mouse.y)
          ctx!.stroke()
        }
      }

      for (const n of nodes) {
        const color = n.hue === 1 ? b : n.hue === 2 ? c : fg
        ctx!.globalAlpha = n.hue === 0 ? 0.55 : 0.95
        ctx!.fillStyle = color
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, n.hue === 0 ? n.r : n.r + 1.2, 0, Math.PI * 2)
        ctx!.fill()
        if (n.hue !== 0) {
          ctx!.globalAlpha = 0.18
          ctx!.beginPath()
          ctx!.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2)
          ctx!.fill()
        }
      }
      ctx!.globalAlpha = 1
    }

    function step() {
      for (const n of nodes) {
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const d = Math.hypot(dx, dy)
        if (d < REACH && d > 1) {
          n.vx += (dx / d) * 0.012
          n.vy += (dy / d) * 0.012
        }
        n.vx *= 0.992
        n.vy *= 0.992
        const speed = Math.hypot(n.vx, n.vy)
        if (speed < 0.08) {
          n.vx += (Math.random() - 0.5) * 0.04
          n.vy += (Math.random() - 0.5) * 0.04
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < -10) n.x = w + 10
        if (n.x > w + 10) n.x = -10
        if (n.y < -10) n.y = h + 10
        if (n.y > h + 10) n.y = -10
      }
    }

    function loop() {
      if (!visible || document.hidden) {
        raf = 0
        return
      }
      step()
      draw()
      raf = requestAnimationFrame(loop)
    }

    function start() {
      if (reduce) {
        draw()
        return
      }
      if (!raf) raf = requestAnimationFrame(loop)
    }

    seed()
    start()

    const ro = new ResizeObserver(() => {
      seed()
      if (reduce) draw()
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(canvas)

    const onVisibility = () => {
      if (!document.hidden) start()
    }
    document.addEventListener("visibilitychange", onVisibility)

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)

    const mo = new MutationObserver(() => {
      palette = readPalette()
      if (reduce) draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={cn("block size-full", className)} />
}
