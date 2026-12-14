import type { ReactNode } from "react"
import { Reveal, SplitText } from "@/components/motion"

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  children,
}: {
  index: string
  label: string
  title: string
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <div className="mb-14 grid gap-6 sm:mb-20 lg:grid-cols-12">
      <Reveal className="lg:col-span-3 lg:pt-4">
        <span className="glass-chip text-muted-foreground">
          <span className="text-gradient font-semibold">{index}</span>
          <span className="h-3 w-px bg-border" aria-hidden />
          {label}
        </span>
      </Reveal>
      <div className="space-y-6 lg:col-span-9">
        <h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <SplitText text={title} />
          {subtitle && (
            <>
              {" "}
              <SplitText text={subtitle} className="text-muted-foreground italic" delay={0.15} />
            </>
          )}
        </h2>
        {children && <Reveal delay={0.2}>{children}</Reveal>}
      </div>
    </div>
  )
}
