"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { ArrowUp, Check, Copy, Linkedin, Mail, MessageCircle } from "lucide-react"
import { ArrowUpRight, GitHub, XLogo } from "@/components/icons"
import { Magnetic, Reveal, SplitText, Stagger, StaggerItem, TiltCard, ease, trackPointer } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { education, profile, projects, skills, socials } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="02" label="More work" title="Earlier projects" />
        <Stagger className="grid gap-6 lg:grid-cols-2" stagger={0.15}>
          {projects.map((p, i) => (
            <StaggerItem key={p.title} className="h-full">
              <TiltCard className="group flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-9" max={5}>
                <span
                  aria-hidden
                  className={cn(
                    "absolute -top-24 -right-24 -z-10 size-64 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-80",
                    i % 2 === 0 ? "bg-accent-3" : "bg-accent-2",
                  )}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-6 bottom-2 -z-10 font-serif text-[9rem] leading-none text-foreground/[0.04] italic select-none"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-4xl tracking-tight sm:text-5xl">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.subtitle}</p>
                  </div>
                  <Magnetic strength={0.25}>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-inset inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={`${p.title} on GitHub`}
                    >
                      <GitHub className="size-3.5" /> Code
                    </a>
                  </Magnetic>
                </div>

                <ul className="mt-8 space-y-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span
                        className="mt-[0.7em] h-px w-4 shrink-0 bg-gradient-to-r from-accent to-accent-2 transition-[width] duration-500 group-hover:w-6"
                        aria-hidden
                      />
                      {pt}
                    </li>
                  ))}
                </ul>

                <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                  {p.tech.map((t) => (
                    <li key={t} className="glass-inset rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

const rings = [
  { size: "50%", duration: "26s", reverse: false, items: ["Python", "TypeScript", "SQL"] },
  { size: "76%", duration: "38s", reverse: true, items: ["RAG", "pgvector", "Gemini", "LangChain", "TensorFlow"] },
  { size: "100%", duration: "52s", reverse: false, items: ["FastAPI", "PostgreSQL", "Redis", "Docker", "AWS", "Next.js"] },
]

export function Stack() {
  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" label="Toolbox" title="What I build with" />
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Stagger as="dl" className="glass divide-y divide-border overflow-hidden rounded-3xl lg:col-span-7" stagger={0.08}>
            {skills.map((s) => (
              <StaggerItem key={s.group} className="grid gap-4 p-6 sm:grid-cols-12 sm:p-7">
                <dt className="kicker sm:col-span-4 sm:pt-1.5">{s.group}</dt>
                <dd className="flex flex-wrap gap-2 sm:col-span-8">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="glass-inset rounded-full px-3.5 py-1.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-[0_8px_24px_-10px_var(--accent)]"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="hidden lg:col-span-5 lg:block" delay={0.2}>
            <Orbit />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Three rings of skills that rotate; labels counter-rotate to stay upright. */
function Orbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden>
      <div className="absolute inset-[28%] rounded-full bg-gradient-to-tr from-accent-3/50 via-accent-2/40 to-accent/50 blur-3xl" />
      {rings.map((ring) => (
        <div
          key={ring.size}
          className={cn("orbit absolute rounded-full border border-dashed border-foreground/15", ring.reverse && "orbit-reverse")}
          style={{
            width: ring.size,
            height: ring.size,
            left: `calc((100% - ${ring.size}) / 2)`,
            top: `calc((100% - ${ring.size}) / 2)`,
            ["--orbit-duration" as string]: ring.duration,
          }}
        >
          {ring.items.map((item, i) => {
            const angle = (2 * Math.PI * i) / ring.items.length
            const x = 50 + 50 * Math.cos(angle)
            const y = 50 + 50 * Math.sin(angle)
            return (
              <span
                key={item}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className="counter-orbit glass-chip block !tracking-normal whitespace-nowrap normal-case text-foreground/85"
                  style={{ ["--orbit-duration" as string]: ring.duration }}
                >
                  {item}
                </span>
              </span>
            )
          })}
        </div>
      ))}
      <div className="glass absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
        <span className="pulse-ring absolute inset-0 rounded-full border border-accent/60" />
        <span className="font-serif text-4xl">
          A<span className="text-gradient italic">y</span>.
        </span>
      </div>
    </div>
  )
}

export function Education() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="04" label="Education" title="University of Mumbai" />
        <ol ref={ref} className="relative space-y-8 pl-10 sm:pl-16">
          <span className="absolute top-2 bottom-2 left-[11px] w-px bg-border sm:left-[19px]" aria-hidden>
            <motion.span
              style={reduce ? undefined : { scaleY: fill }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent-4 via-accent to-accent-2"
            />
          </span>
          {education.map((e, i) => (
            <li key={e.degree} className="relative">
              <span
                className="absolute top-8 -left-10 grid size-6 place-items-center rounded-full sm:-left-16 sm:size-10"
                aria-hidden
              >
                <span className="pulse-ring absolute inset-0 rounded-full border border-accent/70" style={{ animationDelay: `${i * 0.6}s` }} />
                <span className="glass grid size-full place-items-center rounded-full">
                  <span className="size-2 rounded-full bg-gradient-to-br from-accent to-accent-2 sm:size-2.5" />
                </span>
              </span>
              <Reveal>
                <TiltCard className="grid gap-6 rounded-3xl p-6 sm:grid-cols-12 sm:p-8" max={4}>
                  <div className="sm:col-span-3">
                    <div className="font-mono text-sm">{e.period}</div>
                    <span className="mt-3 inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent">{e.note}</span>
                  </div>
                  <div className="space-y-4 sm:col-span-9">
                    <div>
                      <h3 className="font-serif text-3xl tracking-tight">{e.degree}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
                    </div>
                    <div>
                      <p className="kicker mb-3">Coursework</p>
                      <ul className="flex flex-wrap gap-2">
                        {e.coursework.split(", ").map((c) => (
                          <li key={c} className="glass-inset rounded-full px-3 py-1 text-xs text-muted-foreground">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const socialIcons: Record<string, typeof Mail> = {
  GitHub: GitHub as unknown as typeof Mail,
  LinkedIn: Linkedin,
  "X (Twitter)": XLogo as unknown as typeof Mail,
  WhatsApp: MessageCircle,
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div onPointerMove={trackPointer} className="glass beam spotlight overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-16">
          <span
            aria-hidden
            className="absolute -bottom-40 -left-24 -z-10 size-[28rem] rounded-full bg-gradient-to-tr from-accent-3/50 via-accent-2/40 to-accent/40 blur-3xl"
          />
          <Reveal>
            <span className="glass-chip text-muted-foreground">
              <span className="text-gradient font-semibold">05</span>
              <span className="h-3 w-px bg-border" aria-hidden />
              Contact
            </span>
          </Reveal>
          <h2 className="mt-8 font-serif text-5xl leading-[1] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            <SplitText text="Let's build something" />{" "}
            <SplitText text="grounded." delay={0.3} partClassName="text-gradient italic pr-[0.06em]" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Open to backend, ML and full-stack roles. I like hard retrieval problems, reliable background work and products
              people can trust.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn-primary !py-3.5 text-base">
                <Mail className="size-4" /> {profile.email}
              </a>
            </Magnetic>
            <button type="button" onClick={copyEmail} className="btn-glass !py-3.5" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "done" : "copy"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center gap-2"
                >
                  {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
                  {copied ? "Copied" : "Copy email"}
                </motion.span>
              </AnimatePresence>
            </button>
          </Reveal>

          <Stagger as="ul" className="mt-14 grid max-w-3xl gap-3 sm:grid-cols-2" stagger={0.08}>
            {socials.map((s) => {
              const Icon = socialIcons[s.name] ?? ArrowUpRight
              return (
                <StaggerItem as="li" key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-inset group flex h-full items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-foreground transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block">{s.name}</span>
                      <span className="block truncate text-sm text-muted-foreground">{s.handle}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-3 pb-6 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-6 font-mono text-xs text-muted-foreground"
      >
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <Magnetic strength={0.3}>
          <a href="#top" className="glass-inset inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors hover:text-foreground">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </Magnetic>
      </motion.div>
    </footer>
  )
}
