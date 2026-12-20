import { SearchDonorsClient } from "@/components/public/search-donors-client"

// Server Component: renders the public donor search page.
export default function SearchDonorsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <SearchDonorsClient />
    </main>
  )
}
