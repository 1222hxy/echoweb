"use client"

import { MessageSquare, Brain, Sparkles, History, Lock, NotebookPen } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { EchoLogo } from "@/components/echo-logo"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

const WAVEFORM = [10, 16, 22, 14, 28, 18, 24, 12, 30, 20, 15, 26, 14, 22, 11, 18]
const STREAK = [true, true, false, true, true, true, false]

function Card({
  icon: Icon,
  title,
  description,
  className,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border",
        className
      )}
    >
      <div className="mb-4 inline-flex w-fit rounded-xl bg-accent/70 p-2.5 text-foreground/80 transition-colors group-hover:bg-accent">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-medium tracking-tight">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {children}
    </div>
  )
}

export function FeaturesSection() {
  const { t } = useI18n()
  const f = t.features.list

  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow={t.features.eyebrow}
        title={t.features.title}
        subtitle={t.features.subtitle}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {/* Large — Echo remembers */}
        <Card
          icon={Brain}
          title={f[1].title}
          description={f[1].description}
          className="sm:col-span-2 lg:col-span-3 lg:row-span-2"
        >
          <div className="mt-auto pt-6">
            <div className="rounded-xl border border-border/70 bg-background/60 p-4">
              <div className="flex items-start gap-2.5">
                <EchoLogo className="mt-0.5 h-6 w-6" />
                <p className="rounded-2xl rounded-bl-md border border-border/70 bg-card px-3 py-2 text-[13px] leading-relaxed">
                  {t.features.recallExample}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {t.memory.types.map((ty) => (
                  <span
                    key={ty.title}
                    className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                  >
                    {ty.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Talk naturally — waveform */}
        <Card
          icon={MessageSquare}
          title={f[0].title}
          description={f[0].description}
          className="lg:col-span-3"
        >
          <div className="mt-5 flex h-10 items-center gap-[3px]">
            {WAVEFORM.map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-brand/40"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </Card>

        {/* Private by design — toggle */}
        <Card
          icon={Lock}
          title={f[4].title}
          description={f[4].description}
          className="lg:col-span-3"
        >
          <div className="mt-5 flex items-center justify-between rounded-xl border border-border/70 bg-background/60 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              {t.privacy.eyebrow}
            </span>
            <span className="relative h-5 w-9 rounded-full bg-brand">
              <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm" />
            </span>
          </div>
        </Card>

        {/* Clarity — scattered to clear */}
        <Card
          icon={Sparkles}
          title={f[2].title}
          description={f[2].description}
          className="lg:col-span-2"
        >
          <div className="mt-5 space-y-2">
            <div className="h-2 w-4/5 rounded-full bg-muted" />
            <div className="h-2 w-3/5 rounded-full bg-muted" />
            <div className="h-2 w-full rounded-full bg-brand/35" />
          </div>
        </Card>

        {/* Revisit — timeline */}
        <Card
          icon={History}
          title={f[3].title}
          description={f[3].description}
          className="lg:col-span-2"
        >
          <div className="mt-6 flex items-center">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-1 items-center last:flex-none">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    i === 3 ? "bg-brand" : "bg-muted-foreground/30"
                  )}
                />
                {i < 3 && <span className="h-px flex-1 bg-border" />}
              </div>
            ))}
          </div>
        </Card>

        {/* Daily reflection — streak */}
        <Card
          icon={NotebookPen}
          title={f[5].title}
          description={f[5].description}
          className="lg:col-span-2"
        >
          <div className="mt-6 flex gap-1.5">
            {STREAK.map((on, i) => (
              <span
                key={i}
                className={cn(
                  "h-6 flex-1 rounded-md",
                  on ? "bg-brand/40" : "bg-muted"
                )}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
