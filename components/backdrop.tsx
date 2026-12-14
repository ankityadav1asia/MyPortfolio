"use client"

import { useEffect } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"

/**
 * Fixed scene behind every page: drifting aurora light, a faint grid,
 * film grain, and a soft light that follows the cursor so glass panels catch it.
 */
export function Backdrop() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const cx = useMotionValue(-1000)
  const cy = useMotionValue(-1000)

  const sx = useSpring(cx, { stiffness: 120, damping: 22, mass: 0.6 })
  const sy = useSpring(cy, { stiffness: 120, damping: 22, mass: 0.6 })
  const shiftX = useSpring(useTransform(px, [0, 1], [30, -30]), { stiffness: 40, damping: 20 })
  const shiftY = useSpring(useTransform(py, [0, 1], [24, -24]), { stiffness: 40, damping: 20 })

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth)
      py.set(e.clientY / window.innerHeight)
      cx.set(e.clientX)
      cy.set(e.clientY)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [reduce, px, py, cx, cy])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-[-6%]" style={{ x: shiftX, y: shiftY }}>
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
        <div className="aurora-blob aurora-4" />
      </motion.div>
      <div className="grid-lines absolute inset-0" />
      <motion.div
        className="absolute top-0 left-0 size-[640px] rounded-full"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, color-mix(in oklch, var(--accent) 22%, transparent), transparent 62%)",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  )
}
