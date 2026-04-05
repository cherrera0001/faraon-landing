import { Hero } from "@/components/sections/hero"
import { MenuPreview } from "@/components/sections/menu-preview"
import { CafeShowcase } from "@/components/sections/cafe-showcase"
import { HistoriaPreview } from "@/components/sections/historia-preview"
import { UbicacionSection } from "@/components/sections/ubicacion-section"
import { CtaBanner } from "@/components/sections/cta-banner"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Faraon",
  servesCuisine: ["Egyptian", "Arabic", "Middle Eastern"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chillan",
    addressRegion: "Nuble",
    addressCountry: "CL",
  },
  url: "https://faraonfood.cl",
  menu: "https://faraonfood.cl/menu",
  priceRange: "$$",
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <MenuPreview />
      <CafeShowcase />
      <HistoriaPreview />
      <UbicacionSection />
      <CtaBanner />
    </>
  )
}
