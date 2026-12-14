"use client"

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "motion/react"
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export const ease = [0.16, 1, 0.3, 1] as const

/** Fades, lifts and un-blurs its children the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  amount = 0.2,
  ...rest
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  amount?: number
} & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Staggers direct <StaggerItem> children into view. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: "div" | "ul" | "ol" | "dl"
}) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Comp>
  )
}

export const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode
  className?: string
  as?: "div" | "li"
}) {
  const Comp = motion[as]
  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  )
}

/**
 * Splits text into words (or characters) that rise in one after another.
 * Screen readers get the plain string once.
 */
export function SplitText({
  text,
  className,
  wordClassName,
  partClassName,
  by = "word",
  delay = 0,
  stagger,
  inView = true,
}: {
  text: string
  className?: string
  wordClassName?: string
  /** Applied to each animated span; put gradient text here, not on a parent. */
  partClassName?: string
  by?: "word" | "char"
  delay?: number
  stagger?: number
  inView?: boolean
}) {
  const words = text.split(" ")
  const step = stagger ?? (by === "char" ? 0.035 : 0.07)
  let index = 0

  const hidden = { opacity: 0, y: "0.5em", filter: "blur(10px)", rotate: by === "char" ? 6 : 2 }
  const shown = { opacity: 1, y: "0em", filter: "blur(0px)", rotate: 0 }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wi) => {
          const parts = by === "char" ? Array.from(word) : [word]
          return (
            <span key={wi} className={cn("inline-block whitespace-nowrap", wordClassName)}>
              {parts.map((part, pi) => {
                const i = index++
                const transition = { duration: 0.9, delay: delay + i * step, ease }
                return (
                  <motion.span
                    key={pi}
                    className={cn("inline-block", partClassName)}
                    initial={hidden}
                    {...(inView
                      ? { whileInView: shown, viewport: { once: true, amount: 0.6 } }
                      : { animate: shown })}
                    transition={transition}
                  >
                    {part}
                  </motion.span>
                )
              })}
              {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          )
        })}
      </span>
    </span>
  )
}

/** Sets --mx / --my on the element so `.spotlight` can follow the pointer. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty("--mx", `${e.clientX - r.left}px`)
  el.style.setProperty("--my", `${e.clientY - r.top}px`)
}

const tiltSpring = { stiffness: 180, damping: 18, mass: 0.4 }

/** Glass card that tilts toward the pointer in 3D and carries a spotlight. */
export function TiltCard({
  children,
  className,
  max = 7,
  ...rest
}: {
  children: ReactNode
  className?: string
  max?: number
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion()
  const rx = useSpring(0, tiltSpring)
  const ry = useSpring(0, tiltSpring)

  function onMove(e: PointerEvent<HTMLDivElement>) {
    trackPointer(e)
    if (reduce || e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * max * 2)
    rx.set(-py * max * 2)
  }

  function onLeave() {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      className={cn("glass spotlight", className)}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Pulls its child toward the pointer, springing back on leave. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.3 })
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.3 })

  return (
    <motion.div
      className={cn("inline-block", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Counts up to a value like "349" or "39k" when scrolled into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)

  useEffect(() => {
    if (!inView || reduce || !match || !ref.current) return
    const target = Number(match[1])
    const suffix = match[2]
    const node = ref.current
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value}
    </span>
  )
}

/** Cycles through words in place. The width is reserved for the longest word. */
export function WordRotator({ words, className, interval = 2600 }: { words: string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(t)
  }, [words.length, interval, reduce])

  return (
    <span className={cn("relative inline-grid align-bottom", className)} aria-hidden>
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {w}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={words[i]}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap"
          initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }}
          animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-0.5em", filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Thin gradient bar at the top of the viewport that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent-4 via-accent to-accent-2"
    />
  )
}

/** True after mount when the media query matches. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener("change", update)
    return () => mql.removeEventListener("change", update)
  }, [query])
  return matches
}
