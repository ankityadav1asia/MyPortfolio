"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { useTheme } from "next-themes"
import { Menu, X } from "lucide-react"
import { Moon, Sun } from "@/components/icons"
import { Magnetic, ease } from "@/components/motion"
import { profile } from "@/lib/data"
import { cn } from "@/lib/utils"

const links = [
  { id: "corpus", label: "Corpus" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

export function SiteNav() {
  const [active, setActive] = useState("")
  const [hovered, setHovered] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const id of ["top", ...links.map((l) => l.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const pill = hovered ?? active

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
        className={cn(
          "glass mx-auto flex h-14 items-center justify-between gap-3 rounded-full pr-2 pl-5 transition-[max-width] duration-500",
          scrolled ? "max-w-4xl" : "max-w-6xl",
        )}
      >
        <a href="#top" className="font-serif text-2xl leading-none tracking-tight" aria-label={`${profile.name}, back to top`}>
          A<span className="text-gradient italic">y</span>.
        </a>

        <ul className="hidden items-center md:flex" onPointerLeave={() => setHovered(null)}>
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onPointerEnter={() => setHovered(id)}
                className={cn(
                  "relative block rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  active === id || hovered === id ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {pill === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="glass-inset absolute inset-0 -z-10 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Magnetic strength={0.2} className="hidden sm:inline-block">
            <a href={`mailto:${profile.email}`} className="btn-primary !px-4 !py-2">
              Get in touch
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="glass-inset grid size-10 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl bg-background/85 p-3 md:hidden"
          >
            <ul className="grid gap-1">
              {links.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 text-base",
                      active === id ? "glass-inset text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {label}
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="btn-primary mt-3 w-full justify-center">
              Get in touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = !mounted || resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="glass-inset relative grid size-10 place-items-center overflow-hidden rounded-full text-muted-foreground transition-colors hover:text-foreground"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          className="grid place-items-center"
        >
          {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
