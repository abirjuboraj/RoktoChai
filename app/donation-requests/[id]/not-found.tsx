import Link from "next/link"
import { ArrowLeft, SearchX } from "lucide-react"

import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { getSecondaryPillButtonClass } from "@/lib/styles"

// Shown when the request id is invalid or the request no longer exists.
export default function RequestNotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <Card className="border-dashed border-border/80 bg-card/70">
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <SearchX className="size-6" />
            </div>
            <h1 className="text-xl font-extrabold text-foreground">
              Request not found
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              This donation request may have been removed or the link is
              incorrect. Browse the active requests to find another one.
            </p>
            <Link
              href="/donation-requests"
              className={getSecondaryPillButtonClass("default", "mt-2")}
            >
              <ArrowLeft className="size-4" />
              Back to all requests
            </Link>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
