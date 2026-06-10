"use client"

import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { MemorySection } from "@/components/memory-section"
import { DemoSection } from "@/components/demo-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { PrivacySection } from "@/components/privacy-section"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <MemorySection />
        <DemoSection />
        <UseCasesSection />
        <PrivacySection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
