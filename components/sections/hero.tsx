"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"
import { RotateCcw } from "lucide-react"
import { ArrowRight, ArrowUpRight, GitHub } from "@/components/icons"
import { Magnetic, SplitText, TiltCard, WordRotator, ease } from "@/components/motion"
import { NeuralCanvas } from "@/components/neural-canvas"
import { corpus, profile } from "@/lib/data"

const question = "How did the Q3 pricing change affect churn?"

const trace = [
  { op: "plan", text: "3 rewrites · step-back · HyDE" },
  { op: "retrieve", text: "26 passages · vector + full-text" },
  { op: "rerank", text: "top 8 · listwise 0–10" },
  { op: "guard", text: "context relevant", ok: true },
  { op: "answer", text: "Starter rose from $19 to $24", cite: "1" },
  { op: "judge", text: "faithfulness 97% · relevance 93%" },
]

const orbiters = [
  { label: "HyDE", className: "-top-4 left-8", delay: "0s" },
  { label: "pgvector", className: "-top-4 right-20", delay: "-1.5s" },
  { label: "RRF fusion", className: "-bottom-4 right-8", delay: "-3s" },
  { label: "LLM judge", className: "-bottom-4 left-10", delay: "-4.5s" },
]

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] })
  const reduce = useReducedMotion()
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <section ref={section} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24 sm:pt-32">
      <div
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,#000_40%,transparent_85%)]"
        aria-hidden
      >
        <NeuralCanvas className="opacity-80" />
      </div>

      <motion.div
        style={reduce ? undefined : { opacity: fade, y: lift }}
        className="mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-7">
          <motion.a
            href="#corpus"
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="glass beam group inline-flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-on-accent">
              New
            </span>
            Corpus is live: team RAG workspaces
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-8 font-serif text-[clamp(3.6rem,11vw,8.5rem)] leading-[0.92] tracking-tight">
            <SplitText text="Ankit" by="char" inView={false} delay={0.35} />{" "}
            <SplitText text="Yadav." inView={false} delay={0.6} partClassName="text-gradient italic pr-[0.08em]" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease, delay: 0.95 }}
            className="mt-8 font-serif text-3xl leading-tight sm:text-4xl"
          >
            <span className="sr-only">Building AI systems that are grounded, measurable and production-ready.</span>
            <span aria-hidden>
              Building AI systems that are <WordRotator words={["grounded", "measurable", "production-ready"]} className="italic" />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease, delay: 1.05 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {profile.role} working on retrieval pipelines, LLM evaluation, and the backends and job queues that keep them
            running.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease, delay: 1.15 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#corpus" className="btn-primary">
                See the case study <ArrowRight className="size-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-glass">
                <GitHub className="size-4" /> GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glass">
                LinkedIn <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.35 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for opportunities
            </span>
            <span>{profile.location} · Remote-friendly</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 14, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.3, ease, delay: 0.6 }}
          style={{ transformPerspective: 1200 }}
          className="relative lg:col-span-5"
        >
          <div
            className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-accent-3/30 via-accent-2/20 to-accent/30 blur-3xl"
            aria-hidden
          />
          <AnswerTrace />
          {orbiters.map((o) => (
            <span
              key={o.label}
              aria-hidden
              style={{ animationDelay: o.delay }}
              className={`glass-chip float-y absolute hidden text-foreground/80 sm:inline-flex ${o.className}`}
            >
              <span className="size-1.5 rounded-full bg-accent" />
              {o.label}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#corpus"
        aria-label="Scroll to the Corpus case study"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:flex"
      >
        Scroll
        <span className="glass-inset flex h-9 w-5 justify-center rounded-full pt-1.5">
          <motion.span
            className="size-1 rounded-full bg-accent"
            animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  )
}

/** A terminal that types the question, then streams each pipeline step. */
function AnswerTrace() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const [step, setStep] = useState(-1)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setTyped(question.length)
      setStep(trace.length)
      return
    }
    setTyped(0)
    setStep(-1)
    const timers: ReturnType<typeof setTimeout>[] = []
    let t = 900
    for (let i = 1; i <= question.length; i++) {
      timers.push(setTimeout(() => setTyped(i), t))
      t += 26 + Math.random() * 30
    }
    t += 350
    for (let s = 0; s <= trace.length; s++) {
      timers.push(setTimeout(() => setStep(s), t))
      t += s === 4 ? 900 : 620
    }
    return () => timers.forEach(clearTimeout)
  }, [inView, reduce, run])

  const done = step >= trace.length
  const progress = Math.max(0, Math.min(step, trace.length)) / trace.length

  return (
    <TiltCard className="rounded-2xl" max={6}>
      <div ref={ref}>
        <div className="flex items-center justify-between border-b border-border px-4 pt-5 pb-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-accent-2/80" />
            <span className="size-2.5 rounded-full bg-accent/80" />
            <span className="size-2.5 rounded-full bg-accent-4/80" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">corpus · answer trace</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
            <span className={`size-1.5 rounded-full ${done ? "bg-emerald-500" : "animate-pulse bg-accent"}`} />
            {done ? "done" : "live"}
          </span>
        </div>

        <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
          <p className="min-h-[2lh] text-foreground sm:min-h-0">
            <span className="text-accent">?</span> {question.slice(0, typed)}
            {typed < question.length && <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent" />}
          </p>
          <ol className="space-y-2" aria-label="Pipeline trace">
            {trace.map((row, i) => (
              <li key={row.op} className="grid min-h-[1.6rem] grid-cols-[5.5rem_1fr] items-center gap-2">
                <span className={i <= step ? "text-muted-foreground" : "text-muted-foreground/40"}>{row.op}</span>
                <AnimatePresence mode="wait" initial={false}>
                  {i < step ? (
                    <motion.span
                      key="done"
                      initial={{ opacity: 0, x: -6, filter: "blur(4px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.4, ease }}
                      className={row.ok ? "text-emerald-600 dark:text-emerald-400" : "text-foreground/90"}
                    >
                      {row.ok && "✓ "}
                      {row.text}
                      {row.cite && (
                        <>
                          {" "}
                          <span className="rounded bg-accent-soft px-1 text-[11px] text-accent">[{row.cite}]</span>…
                        </>
                      )}
                    </motion.span>
                  ) : i === step ? (
                    <motion.span key="run" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1" aria-hidden>
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="size-1.5 rounded-full bg-accent"
                          animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                        />
                      ))}
                    </motion.span>
                  ) : (
                    <span key="wait" className="h-px w-10 bg-border" aria-hidden />
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ol>
          <div className="h-1 overflow-hidden rounded-full bg-border" aria-hidden>
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-accent-4 via-accent to-accent-2"
              animate={{ scaleX: progress }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 pt-3 pb-5 text-xs text-muted-foreground">
          <span>
            What one question looks like inside{" "}
            <a href={corpus.liveUrl} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-accent underline-offset-4">
              Corpus
            </a>
            . Demo data.
          </span>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            disabled={!done}
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] tracking-wider uppercase transition-opacity hover:text-foreground disabled:opacity-0"
          >
            <RotateCcw className="size-3" /> Replay
          </button>
        </div>
      </div>
    </TiltCard>
  )
}
