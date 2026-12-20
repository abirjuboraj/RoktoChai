import { ContactSection } from "@/components/home/contact-section"
import { FeaturedSection } from "@/components/home/featured-section"
import { HeroBanner } from "@/components/home/hero-banner"

export default function Page() {
  return (
    <main>
      <HeroBanner />
      <FeaturedSection />
      <ContactSection />
    </main>
  )
}
