"use client"

import { Users, FolderOpen, Heart, Lightbulb, Clock } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { SectionHeading } from "@/components/section-heading"

const iconMap = [Users, FolderOpen, Heart, Lightbulb, Clock]

export function MemorySection() {
  const { t } = useI18n()

  return (
    <section id="memory" className="relative py-24 sm:py-32">
      {/* Soft full-width band — transitions in and out rather than a hard edge */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-muted/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow={t.memory.eyebrow}
          title={t.memory.title}
          subtitle={t.memory.subtitle}
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {t.memory.types.map((type, index) => {
            const Icon = iconMap[index]
            return (
              <div
                key={type.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-5 transition-all hover:border-border hover:shadow-lg hover:shadow-black/[0.03] dark:hover:shadow-black/20"
              >
                <div className="mb-4 inline-flex w-fit rounded-xl bg-accent/70 p-2.5 text-foreground/80">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium tracking-tight">{type.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {type.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
                  {type.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[12px] text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
