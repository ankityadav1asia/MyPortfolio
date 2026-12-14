"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"
import { Cpu, Files, ListChecks, Lock, ShieldCheck, Sparkles, Users } from "lucide-react"
import { ArrowUpRight, GitHub } from "@/components/icons"
import { CountUp, Magnetic, Reveal, Stagger, StaggerItem, TiltCard, ease, trackPointer, useMediaQuery } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { corpus } from "@/lib/data"
import { cn } from "@/lib/utils"

export function CorpusCaseStudy() {
  return (
    <section id="corpus" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="01" label="Featured build" title="Corpus." subtitle="Ask your documents. Get cited answers.">
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{corpus.summary}</p>
          <div className="flex flex-wrap gap-3 pt-6">
            <Magnetic>
              <a href={corpus.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open live app <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={corpus.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-glass">
                <GitHub className="size-4" /> Source
              </a>
            </Magnetic>
            <Magnetic>
              <a href={corpus.docsUrl} target="_blank" rel="noopener noreferrer" className="btn-glass">
                Architecture notes <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
          </div>
        </SectionHeading>

        <ProductShot />
        <Stats />
        <Pipeline />
        <Highlights />
      </div>

      <Gallery />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Stagger as="ul" className="mt-16 flex flex-wrap gap-2" stagger={0.04}>
          {corpus.tech.map((t) => (
            <StaggerItem as="li" key={t} className="glass-chip !tracking-normal normal-case text-muted-foreground">
              {t}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Browser frame that leans back in 3D and straightens as it scrolls into view. */
function ProductShot() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [26, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 0.7])

  return (
    <div ref={ref} className="relative [perspective:1400px]">
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity: glow }}
        className="absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[3rem] bg-gradient-to-tr from-accent-3/50 via-accent-2/40 to-accent/50 blur-3xl"
      />
      <motion.figure
        style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}
        className="glass overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-accent-2/80" />
            <span className="size-2.5 rounded-full bg-accent/80" />
            <span className="size-2.5 rounded-full bg-accent-4/80" />
          </div>
          <div className="glass-inset mx-auto flex max-w-xs flex-1 items-center justify-center gap-2 truncate rounded-full px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <Lock className="size-3" aria-hidden /> corpusragagent.vercel.app
          </div>
          <span className="w-10" aria-hidden />
        </div>
        <div className="relative aspect-[1440/900] overflow-hidden">
          <Image
            src="/corpus/chat-light.webp"
            alt="Corpus answering a question with numbered citations, an inline chart, quality scores and follow-up questions"
            width={1440}
            height={1400}
            className="block w-full dark:hidden"
          />
          <Image
            src="/corpus/chat-dark.webp"
            alt="Corpus answering a question with numbered citations, an inline chart, quality scores and follow-up questions"
            width={1440}
            height={1400}
            className="hidden w-full dark:block"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/90 to-transparent" />
        </div>
      </motion.figure>
    </div>
  )
}

function Stats() {
  return (
    <Stagger as="dl" className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
      {corpus.stats.map((s) => (
        <StaggerItem key={s.label}>
          <TiltCard className="h-full rounded-2xl p-6" max={10}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-serif text-5xl leading-none tracking-tight sm:text-6xl">
              <CountUp value={s.value} className="text-gradient" />
            </dd>
            <dd className="mt-3 text-sm leading-snug text-muted-foreground">{s.label}</dd>
          </TiltCard>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

/** The seven steps, with a signal that travels through them while on screen. */
function Pipeline() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const steps = corpus.pipeline
  const last = steps.length - 1

  useEffect(() => {
    if (!inView || reduce) return
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 1500)
    return () => clearInterval(t)
  }, [inView, reduce, steps.length])

  return (
    <div ref={ref} className="mt-28">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-serif text-4xl tracking-tight sm:text-5xl">
          How an answer <span className="text-gradient italic">gets made</span>
        </h3>
        <p className="max-w-md text-sm text-muted-foreground">
          Every step streams to the browser as it runs, so people see the research, not a spinner.
        </p>
      </Reveal>

      <div className="relative">
        {/* connectors */}
        <div className="absolute top-[22px] right-[7%] left-[7%] hidden h-px bg-border xl:block" aria-hidden>
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-accent-4 via-accent to-accent-2"
            animate={{ scaleX: active / last }}
            transition={{ duration: 0.8, ease }}
          />
        </div>
        <div className="absolute top-6 bottom-6 left-[22px] w-px bg-border xl:hidden" aria-hidden>
          <motion.div
            className="w-full origin-top bg-gradient-to-b from-accent-4 via-accent to-accent-2"
            style={{ height: "100%" }}
            animate={{ scaleY: active / last }}
            transition={{ duration: 0.8, ease }}
          />
        </div>

        <Stagger as="ol" className="relative grid max-w-3xl gap-5 xl:max-w-none xl:grid-cols-7 xl:gap-3" stagger={0.09}>
          {steps.map((p, i) => {
            const on = i === active
            const passed = i <= active
            return (
              <StaggerItem as="li" key={p.step} className="flex gap-4 xl:flex-col">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Highlight step ${i + 1}: ${p.step}`}
                  className={cn(
                    "relative grid size-11 shrink-0 place-items-center rounded-full font-mono text-xs transition-all duration-500",
                    passed ? "glass text-foreground" : "glass-inset text-muted-foreground",
                    on && "scale-110 text-on-accent",
                  )}
                >
                  {on && (
                    <>
                      <span className="pulse-ring absolute inset-0 rounded-full border border-accent" aria-hidden />
                      <motion.span
                        layoutId="pipeline-dot"
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-accent-2"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    </>
                  )}
                  <span className="relative">{String(i + 1).padStart(2, "0")}</span>
                </button>
                <div
                  className={cn(
                    "flex flex-1 flex-col gap-2 rounded-2xl p-4 transition-all duration-500",
                    on ? "glass" : "border border-transparent",
                    p.output && "bg-accent-soft",
                  )}
                >
                  <span className={cn("text-base font-medium", on ? "text-gradient" : "text-foreground")}>{p.step}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{p.detail}</span>
                  {p.output && (
                    <code className="glass-inset mt-auto rounded-lg px-2 py-1.5 font-mono text-[11px] leading-snug">“{p.output}”</code>
                  )}
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </div>
  )
}

const highlightMeta: Record<string, { icon: typeof Files; span: string; visual?: () => ReactNode }> = {
  "Any source": { icon: Files, span: "lg:col-span-2", visual: SourcesVisual },
  Studio: { icon: Sparkles, span: "" },
  "Built for teams": { icon: Users, span: "" },
  "Secure by default": { icon: ShieldCheck, span: "lg:col-span-2", visual: SecurityVisual },
  "Jobs that finish": { icon: ListChecks, span: "lg:col-span-2", visual: JobsVisual },
  "Model-agnostic": { icon: Cpu, span: "" },
}

function Highlights() {
  return (
    <div className="mt-28">
      <Reveal className="mb-10">
        <h3 className="font-serif text-4xl tracking-tight sm:text-5xl">
          What&apos;s <span className="text-gradient italic">inside</span>
        </h3>
      </Reveal>
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {corpus.highlights.map((h, i) => {
          const meta = highlightMeta[h.title] ?? { icon: Sparkles, span: "" }
          const Icon = meta.icon
          const Visual = meta.visual
          return (
            <StaggerItem key={h.title} className={cn("min-w-0", meta.span)}>
              <div onPointerMove={trackPointer} className="glass spotlight group flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="glass-inset grid size-11 place-items-center rounded-xl text-accent transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className={cn("mt-6 flex flex-1 flex-col gap-6", Visual && "lg:flex-row lg:items-end")}>
                  <div className="flex-1 space-y-3">
                    <h4 className="text-xl font-medium">{h.title}</h4>
                    <p className="leading-relaxed text-muted-foreground">{h.body}</p>
                  </div>
                  {Visual && (
                    <div className="lg:w-[45%]" aria-hidden>
                      <Visual />
                    </div>
                  )}
                </div>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </div>
  )
}

function SourcesVisual() {
  const kinds = ["PDF", "OCR scans", "Images", "Audio", "Video", "Web pages", "YouTube", "Drive", "Notion", "GitHub"]
  const a = kinds.slice(0, 5)
  const b = kinds.slice(5)
  return (
    <div className="fade-x space-y-2 overflow-hidden">
      {[a, b].map((row, r) => (
        <div key={r} className="flex">
          <div
            className={cn("marquee-track flex shrink-0 gap-2 pr-2", r === 1 && "marquee-reverse")}
            style={{ ["--marquee-duration" as string]: "18s" }}
          >
            {[...row, ...row].map((k, i) => (
              <span key={i} className="glass-inset shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs text-foreground/80">
                {k}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function SecurityVisual() {
  const rows = ["server-side sessions", "nonce CSP", "AES-256-GCM", "SSRF-safe fetch", "signed webhooks"]
  return (
    <div className="glass-inset relative overflow-hidden rounded-xl p-4 font-mono text-xs" style={{ ["--scan-distance" as string]: "118px" }}>
      <div className="scan absolute inset-x-0 top-2 h-8 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
      <ul className="relative space-y-1.5">
        {rows.map((r) => (
          <li key={r} className="flex items-center justify-between gap-3">
            <span className="text-foreground/80">{r}</span>
            <span className="text-emerald-600 dark:text-emerald-400">✓</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function JobsVisual() {
  const jobs = [
    { name: "ingest", delay: "0s" },
    { name: "embed", delay: "-0.9s" },
    { name: "transcribe", delay: "-1.8s" },
    { name: "crawl", delay: "-2.7s" },
  ]
  return (
    <div className="glass-inset space-y-2.5 rounded-xl p-4 font-mono text-xs">
      {jobs.map((j) => (
        <div key={j.name} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
          <span className="text-muted-foreground">{j.name}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-border">
            <span
              className="job-bar block h-full rounded-full bg-gradient-to-r from-accent-4 via-accent to-accent-2"
              style={{ animationDelay: j.delay }}
            />
          </span>
        </div>
      ))}
      <p className="pt-1 text-[10px] tracking-wider text-muted-foreground uppercase">for update skip locked</p>
    </div>
  )
}

/** Pinned on large screens: vertical scroll moves the screenshots sideways. */
function Gallery() {
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const reduce = useReducedMotion()
  const pinned = isDesktop && !reduce

  const intro = (
    <div className="flex w-[min(80vw,22rem)] shrink-0 flex-col justify-center gap-4 lg:w-[26rem]">
      <span className="kicker">Inside the product</span>
      <h3 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
        One set of sources, <span className="text-gradient italic">many outputs.</span>
      </h3>
      <p className="text-muted-foreground">
        {pinned ? "Keep scrolling to move through the studio." : "Swipe to move through the studio."}
      </p>
    </div>
  )

  const cards = corpus.gallery.map((g, i) => (
    <a
      key={g.src}
      href={g.src}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={trackPointer}
      className="glass spotlight group block w-[85vw] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-[60vw] lg:w-[46vw] xl:w-[40rem]"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <Image
          src={g.src}
          alt={g.caption}
          width={g.w}
          height={g.h}
          loading="lazy"
          className="w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
      </div>
      <p className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 text-sm text-muted-foreground">
        <span>
          <span className="mr-2 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
          {g.caption}
        </span>
        <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </p>
    </a>
  ))

  if (!pinned) {
    return (
      <div className="mt-28">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8">
          {intro}
          {cards}
        </div>
      </div>
    )
  }

  return (
    <PinnedTrack>
      {intro}
      {cards}
    </PinnedTrack>
  )
}

function PinnedTrack({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  return (
    <div ref={target} className="relative mt-28" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-center gap-8 pr-[8vw] pl-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
