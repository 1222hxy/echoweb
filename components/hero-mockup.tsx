"use client"

import { Check, Sparkles } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { EchoLogo } from "@/components/echo-logo"
import { cn } from "@/lib/utils"

// The hero centerpiece: a realistic Echo "app window" — a conversation on the
// left, the memory/summary Echo generates on the right, and a saved status.
export function HeroMockup({ className }: { className?: string }) {
  const { t } = useI18n()

  return (
    <div className={cn("relative", className)}>
      {/* Local glow that grounds the window against the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(50% 50% at 60% 30%, hsl(var(--brand) / 0.18), transparent 70%)",
        }}
      />

      <div className="animate-float overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-black/[0.08] ring-1 ring-black/5 dark:shadow-black/40 dark:ring-white/10">
        {/* Window bar */}
        <div className="flex items-center gap-2 border-b border-border/70 bg-muted/40 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/25" />
          <span className="mx-auto text-xs font-medium text-muted-foreground">
            {t.demo.appLabel}
          </span>
          {/* keep the label optically centered */}
          <span className="w-[42px]" />
        </div>

        {/* Body */}
        <div className="grid sm:grid-cols-[1.25fr_1fr]">
          {/* Conversation */}
          <div className="flex flex-col gap-4 p-5">
            {/* User */}
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-2xl rounded-br-md bg-secondary px-3.5 py-2.5 text-[13px] leading-relaxed text-secondary-foreground">
                {t.demo.userMessage}
              </div>
            </div>

            {/* Echo */}
            <div className="flex items-start gap-2.5">
              <EchoLogo className="mt-0.5 h-6 w-6" />
              <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-border/70 bg-background px-3.5 py-2.5 text-[13px] leading-relaxed">
                {t.demo.echoResponse}
              </div>
            </div>

            {/* Status pill */}
            <div className="mt-1 flex items-center gap-2 pl-9">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-[11px] font-medium text-foreground/80">
                <Sparkles className="h-3 w-3 text-brand" />
                {t.demo.reflectionStatus}
              </span>
            </div>
          </div>

          {/* Generated memory / summary */}
          <div className="flex flex-col gap-3 border-t border-border/70 bg-muted/30 p-5 sm:border-l sm:border-t-0">
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3 w-3" />
              {t.demo.savedStatus}
            </div>

            <div className="rounded-xl border border-border/70 bg-card p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {t.demo.summaryTitle}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/90">
                {t.demo.summaryContent}
              </p>
            </div>

            <div className="rounded-xl border border-border/70 bg-card p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {t.demo.memoryTitle}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/90">
                {t.demo.memoryContent}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
