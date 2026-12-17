import { FeaturedSection } from "@/components/home/featured-section"
import { HeroBanner } from "@/components/home/hero-banner"
import { Navbar } from "@/components/navbar"

export default function Page() {
  return (
    <div className="min-h-svh">
      <Navbar />

      <main>
        <HeroBanner />
        <FeaturedSection />
      </main>
    </div>
  )
}
