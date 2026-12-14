import { corpus, skills } from "@/lib/data"

const all = Array.from(new Set([...skills.flatMap((s) => s.items), ...corpus.tech]))
const rowA = all.filter((_, i) => i % 2 === 0)
const rowB = all.filter((_, i) => i % 2 === 1)

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  return (
    <div className="marquee-pause flex overflow-hidden">
      <ul
        className={`marquee-track flex shrink-0 items-center gap-3 pr-3 ${reverse ? "marquee-reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {[...items, ...items].map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="glass-inset flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 font-mono text-sm whitespace-nowrap text-muted-foreground"
          >
            <span className="size-1.5 rotate-45 bg-gradient-to-br from-accent to-accent-2" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="relative py-10">
      <div className="glass fade-x -mx-4 -rotate-2 space-y-3 rounded-none border-x-0 py-5">
        <Row items={rowA} duration="55s" />
        <Row items={rowB} duration="65s" reverse />
      </div>
    </section>
  )
}
