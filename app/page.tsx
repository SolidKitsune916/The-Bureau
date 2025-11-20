import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { NavigationCards } from "@/components/navigation-cards"
import { OpeningSection } from "@/components/opening-section"
import { ValuesSection } from "@/components/values-section"
import { UtilityLayerSection } from "@/components/utility-layer-section"
import { VenturesSection } from "@/components/ventures-section"
import { FinalThoughtsSection } from "@/components/final-thoughts-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <NavigationCards />
      <OpeningSection />
      <ValuesSection />
      <UtilityLayerSection />
      <VenturesSection />
      <FinalThoughtsSection />
      <Footer />
    </main>
  )
}
