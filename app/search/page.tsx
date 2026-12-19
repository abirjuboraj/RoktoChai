import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { SearchDonorsClient } from "@/components/public/search-donors-client"

// Server Component: renders the public donor search page.
export default function SearchDonorsPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <SearchDonorsClient />
      </main>

      <Footer />
    </div>
  )
}
