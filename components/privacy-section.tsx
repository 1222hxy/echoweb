"use client"

import { Shield, Trash2, Lock, UserX } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { SectionHeading } from "@/components/section-heading"

const iconMap = [Shield, Trash2, Lock, UserX]

export function PrivacySection() {
  const { t } = useI18n()

  return (
    <section id="privacy" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-muted/40 to-transparent"
      />

      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow={t.privacy.eyebrow}
          title={t.privacy.title}
          subtitle={t.privacy.subtitle}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {t.privacy.points.map((point, index) => {
            const Icon = iconMap[index]
            return (
              <div
                key={point.title}
                className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-6"
              >
                <div className="inline-flex shrink-0 rounded-xl bg-accent/70 p-2.5 text-foreground/80">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-medium tracking-tight">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
