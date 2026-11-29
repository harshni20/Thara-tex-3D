import { BrandStory } from "@/components/BrandStory"
import { CollectionSection } from "@/components/CollectionSection"
import { CraftsmanshipSection } from "@/components/CraftsmanshipSection"
import { FinalCTA } from "@/components/FinalCTA"
import { Footer } from "@/components/Footer"
import { HeroVideoScroll } from "@/components/HeroVideoScroll"
import { LookbookSection } from "@/components/LookbookSection"
import { Navbar } from "@/components/Navbar"
import { ProcessSection } from "@/components/ProcessSection"
import { ScrollTextOverlays } from "@/components/ScrollTextOverlays"
import { TestimonialsSection } from "@/components/TestimonialsSection"

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#f7f4ef] text-[#141210] transition-colors duration-300 dark:bg-[#080808] dark:text-[#f5f2ed]">
      {/* Subtle cinematic grain overlay */}
      <div
        aria-hidden="true"
        className="cinematic-grain pointer-events-none fixed inset-0 z-40 opacity-35"
      />

      <Navbar />

      <main>
        <HeroVideoScroll>
          <ScrollTextOverlays />
          <BrandStory />
          <ProcessSection />
          <CollectionSection />
          <CraftsmanshipSection />
          <LookbookSection />
          <TestimonialsSection />
          <FinalCTA />
          <Footer />
        </HeroVideoScroll>
      </main>
    </div>
  )
}
