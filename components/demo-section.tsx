"use client"

import { Sparkles, Brain, ArrowRight, ArrowDown, NotebookPen } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { EchoLogo } from "@/components/echo-logo"
import { SectionHeading } from "@/components/section-heading"

export function DemoSection() {
  const { t } = useI18n()

  const outputs = [
    { icon: Sparkles, title: t.demo.summaryTitle, content: t.demo.summaryContent },
    { icon: Brain, title: t.demo.memoryTitle, content: t.demo.memoryContent },
    { icon: ArrowRight, title: t.demo.nextStepTitle, content: t.demo.nextStepContent },
  ]

  return (
    <section id="demo" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow={t.demo.eyebrow}
        title={t.demo.title}
        subtitle={t.demo.subtitle}
      />

      <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_auto_1.25fr]">
        {/* Input — scattered thoughts */}
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
            <NotebookPen className="h-4 w-4" />
            {t.demo.inputLabel}
          </div>
          <div className="space-y-2.5">
            {t.demo.fragments.map((fragment, i) => (
              <div
                key={i}
                className="rounded-xl border border-dashed border-border bg-background/50 px-3.5 py-2.5 text-[13px] leading-relaxed text-muted-foreground"
              >
                {fragment}
              </div>
            ))}
          </div>
        </div>

        {/* Echo — the transform */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="rounded-2xl border border-border/70 bg-card p-3 shadow-sm">
            <EchoLogo className="h-8 w-8" />
          </div>
          <span className="text-[12px] text-muted-foreground">
            {t.demo.processLabel}
          </span>
          <ArrowDown className="h-4 w-4 text-muted-foreground/60 lg:hidden" />
          <ArrowRight className="hidden h-4 w-4 text-muted-foreground/60 lg:block" />
        </div>

        {/* Output — structured */}
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
            <Sparkles className="h-4 w-4 text-brand" />
            {t.demo.outputLabel}
          </div>
          <div className="space-y-3">
            {outputs.map((out) => {
              const Icon = out.icon
              return (
                <div
                  key={out.title}
                  className="rounded-xl border border-border/70 bg-background/60 p-4"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-brand" />
                    <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      {out.title}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {out.content}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
