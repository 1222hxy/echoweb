"use client"

import { useI18n } from "@/i18n/provider"
import { SectionHeading } from "@/components/section-heading"

export function UseCasesSection() {
  const { t } = useI18n()

  return (
    <section id="use-cases" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow={t.useCases.eyebrow}
        title={t.useCases.title}
        subtitle={t.useCases.subtitle}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.useCases.list.map((useCase, index) => (
          <div
            key={useCase.title}
            className="group rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border"
          >
            <span className="text-[13px] font-medium tabular-nums text-brand/70">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-base font-medium tracking-tight">
              {useCase.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {useCase.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
