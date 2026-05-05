import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PillarsSection } from "@/components/pillars-section"
import { EpisodesSection } from "@/components/episodes-section"
import { WhySection } from "@/components/why-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PillarsSection />
      <EpisodesSection />
      <WhySection />
      <Footer />
    </main>
  )
}
