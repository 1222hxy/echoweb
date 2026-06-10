"use client"

import { ArrowRight, Play, Lock } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/section-heading"
import { HeroMockup } from "@/components/hero-mockup"

export function HeroSection() {
  const { t } = useI18n()

  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-6 py-20 lg:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        {/* Copy */}
        <div className="flex min-w-0 flex-col items-start gap-7">
          <Eyebrow>{t.hero.eyebrow}</Eyebrow>

          <h1 className="max-w-[16ch] text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            {t.hero.title}
          </h1>

          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button size="lg" className="w-full sm:w-auto">
              {t.hero.startButton}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Play className="h-4 w-4" />
              {t.hero.watchDemo}
            </Button>
          </div>

          <p className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <Lock className="h-3.5 w-3.5" />
            {t.hero.trust}
          </p>
        </div>

        {/* Product mockup — stacks below the copy on mobile */}
        <HeroMockup className="w-full min-w-0 lg:translate-x-2" />
      </div>
    </section>
  )
}
