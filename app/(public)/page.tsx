import { ContactSection } from "@/components/home/contact-section"
import { FeaturedSection } from "@/components/home/featured-section"
import { FundingFaqTeaser } from "@/components/home/funding-faq-teaser"
import { HeroBanner } from "@/components/home/hero-banner"

export default function Page() {
  return (
    <main>
      <HeroBanner />
      <FeaturedSection />
      <FundingFaqTeaser />
      <ContactSection />
    </main>
  )
}
