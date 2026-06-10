"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, ArrowRight } from "lucide-react"
import { useI18n } from "@/i18n/provider"
import { Button } from "@/components/ui/button"
import { EchoLogo } from "@/components/echo-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"

export function SiteHeader() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  const navItems = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.memory, href: "#memory" },
    { label: t.nav.demo, href: "#demo" },
    { label: t.nav.useCases, href: "#use-cases" },
    { label: t.nav.privacy, href: "#privacy" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-border/60 bg-background/70 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/55">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <EchoLogo className="h-7 w-7" />
            <span className="text-[15px] font-medium tracking-tight">Echo</span>
          </Link>

          {/* Center nav — absolutely centered, lighter weight, roomy hit areas */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-[13px] font-normal text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-1">
            <LanguageToggle />
            <ThemeToggle />
            <div className="mx-1.5 hidden h-5 w-px bg-border md:block" />
            <Button size="sm" className="hidden md:inline-flex">
              {t.nav.getStarted}
            </Button>

            {/* Mobile menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-background/95 backdrop-blur-xl"
              >
                <div className="flex items-center gap-2.5 pt-[env(safe-area-inset-top)]">
                  <EchoLogo className="h-7 w-7" />
                  <span className="text-[15px] font-medium tracking-tight">Echo</span>
                </div>
                <nav className="mt-10 flex flex-col gap-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <Button
                  size="lg"
                  className="mt-8 w-full"
                  onClick={() => setOpen(false)}
                >
                  {t.nav.getStarted}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
