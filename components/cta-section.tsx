"use client"

import { ArrowRight } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  const { t } = useI18n()

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card px-6 py-16 text-center sm:py-20">
        {/* Brand glow */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 80% at 50% 0%, hsl(var(--brand) / 0.16), transparent 70%)",
          }}
        />
        {/* Faint grid texture, fading out */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(var(--foreground) / 0.04) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.04) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 70% 80% at 50% 50%, #000, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 80% at 50% 50%, #000, transparent 75%)",
          }}
        />

        <h2 className="mx-auto max-w-xl text-balance text-3xl font-medium leading-[1.15] tracking-tight sm:text-4xl">
          {t.cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
          {t.cta.subtitle}
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg">
            {t.cta.button}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-4 text-[13px] text-muted-foreground">{t.cta.note}</p>
      </div>
    </section>
  )
}
