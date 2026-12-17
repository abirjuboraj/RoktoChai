import { HeroBanner } from "@/components/home/hero-banner"
import { Navbar } from "@/components/navbar"

export default function Page() {
  return (
    <div className="min-h-svh">
      <Navbar />

      <main>
        <HeroBanner />
      </main>
    </div>
  )
}
