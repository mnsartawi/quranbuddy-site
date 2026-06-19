import { HeroSection, AboutSection, FeaturesSection, PricingSection } from "@/components/ui/hero"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"

export default function DemoOne() {
  return (
    <div className="flex w-full flex-col">
      <Header />
      <main className="relative grow">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 isolate overflow-hidden contain-strict"
        >
          <div className="absolute inset-0 -top-14 isolate -z-10 bg-[radial-gradient(35%_80%_at_49%_0%,--theme(--color-foreground/.08),transparent)] contain-strict" />
        </div>
        <div className="space-y-24 md:space-y-32">
          <HeroSection />
          <AboutSection />
          <FeaturesSection />
          <PricingSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
