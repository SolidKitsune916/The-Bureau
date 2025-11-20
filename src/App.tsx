import React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { NavigationCards } from "@/components/navigation-cards"
import { ValuesSection } from "@/components/values-section"
import { UtilityLayerSection } from "@/components/utility-layer-section"
import { VenturesSection } from "@/components/ventures-section"
import { FinalThoughtsSection } from "@/components/final-thoughts-section"
import { Footer } from "@/components/footer"

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <main className="min-h-screen font-sans antialiased">
        <Header />
        <HeroSection />
        <NavigationCards />
        <ValuesSection />
        <UtilityLayerSection />
        <VenturesSection />
        <FinalThoughtsSection />
        <Footer />
      </main>
    </ThemeProvider>
  )
}

export default App

