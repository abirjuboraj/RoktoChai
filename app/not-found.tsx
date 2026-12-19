import Link from "next/link"
import { ArrowLeft, Droplet, Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mx-auto max-w-md space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          <Droplet className="size-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            404 · Page Not Found
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            The page or blood donation request you&apos;re looking for may have
            been removed or the link might be incorrect.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className={buttonVariants({
              variant: "default",
              className: "rounded-full px-6 font-semibold",
            })}
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <Link
            href="/donation-requests"
            className={buttonVariants({
              variant: "outline",
              className: "rounded-full px-6 font-semibold",
            })}
          >
            <Search className="size-4" />
            Browse Requests
          </Link>
        </div>
      </div>
    </main>
  )
}
