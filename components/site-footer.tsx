"use client"

import Link from "next/link"
import { useI18n } from "@/i18n/provider"
import { EchoLogo } from "@/components/echo-logo"

export function SiteFooter() {
  const { t } = useI18n()

  const navItems = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.memory, href: "#memory" },
    { label: t.nav.demo, href: "#demo" },
    { label: t.nav.useCases, href: "#use-cases" },
    { label: t.nav.privacy, href: "#privacy" },
  ]

  return (
    <footer className="relative border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <EchoLogo className="h-7 w-7" />
              <span className="text-[15px] font-medium tracking-tight">Echo</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6">
          <p className="text-[13px] text-muted-foreground">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
